from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pathlib import Path
from typing import List
import shutil

from models import init_engine_and_session, Event, User
from ai_processor import extract_text_from_any, parse_events_from_text
from pydantic import BaseModel
from passlib.context import CryptContext
import jwt
from datetime import datetime, timedelta

app = FastAPI(title="DAYLY Backend", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).parent
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

SessionLocal = init_engine_and_session(BASE_DIR / "dayly.sqlite")
pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")
JWT_SECRET = "dayly_dev_secret_change_me"
JWT_ALG = "HS256"


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/upload")
async def upload(file: UploadFile = File(...)):
    dest = UPLOAD_DIR / file.filename
    with dest.open("wb") as f:
        shutil.copyfileobj(file.file, f)

    raw_text = extract_text_from_any(dest)
    events = parse_events_from_text(raw_text)

    # save events
    with SessionLocal() as db:
        for ev in events:
            db_event = Event(title=ev["title"], start_iso=ev["start"], end_iso=ev.get("end"))
            db.add(db_event)
        db.commit()

    return JSONResponse({"events": events})


class AuthPayload(BaseModel):
    email: str
    password: str


@app.post("/api/auth/signup")
def signup(payload: AuthPayload):
    with SessionLocal() as db:
        existing = db.query(User).filter(User.email == payload.email).first()
        if existing:
            raise HTTPException(400, "Email already registered")
        u = User(email=payload.email, password_hash=pwd.hash(payload.password))
        db.add(u)
        db.commit()
        db.refresh(u)
        token = jwt.encode({"sub": u.email, "exp": datetime.utcnow() + timedelta(days=7)}, JWT_SECRET, algorithm=JWT_ALG)
        return {"token": token}


@app.post("/api/auth/login")
def login(payload: AuthPayload):
    with SessionLocal() as db:
        u = db.query(User).filter(User.email == payload.email).first()
        if not u or not pwd.verify(payload.password, u.password_hash):
            raise HTTPException(401, "Invalid credentials")
        token = jwt.encode({"sub": u.email, "exp": datetime.utcnow() + timedelta(days=7)}, JWT_SECRET, algorithm=JWT_ALG)
        return {"token": token}


