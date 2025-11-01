DAYLY - AI Scheduler (Scaffold)

This repository contains a minimal, runnable scaffold for DAYLY: a full-stack app that accepts PDF/Image/Text files, extracts tasks/events with an AI stub, and displays them on a calendar.

Stack
- Frontend: React + Vite + FullCalendar
- Backend: FastAPI (Python)
- Storage: SQLite (local) for events; local backend/uploads/ for files

Prerequisites
- Node.js 18+
- Python 3.11+
- (Optional) Tesseract OCR installed for image text extraction

Setup (Windows PowerShell)

1) Backend
  cd backend
  python -m venv .venv
  . .venv/Scripts/Activate.ps1
  pip install -r requirements.txt
  uvicorn main:app --reload --host 127.0.0.1 --port 8000

2) Frontend (in a new terminal)
  cd frontend
  npm install
  npm run dev

Open http://localhost:5173 and upload a file. Parsed events will appear on the calendar.

Branding
- Put your logo at frontend/public/dayly-logo.png.

Notes
- The AI parser is a lightweight heuristic in backend/ai_processor.py.
- You can later plug in OpenAI or other LLMs and PostgreSQL without changing the UI.


