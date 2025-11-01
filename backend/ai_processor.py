from pathlib import Path
from typing import List, Dict
from pdfminer.high_level import extract_text as pdf_extract_text
from PIL import Image
import pytesseract
import re
from dateutil import parser as dateparser


def extract_text_from_any(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        return pdf_extract_text(str(path))
    if suffix in {".png", ".jpg", ".jpeg", ".webp"}:
        try:
            return pytesseract.image_to_string(Image.open(path))
        except Exception:
            return ""
    # fallback: treat as text
    try:
        return Path(path).read_text(encoding="utf-8", errors="ignore")
    except Exception:
        return ""


def parse_events_from_text(text: str) -> List[Dict[str, str]]:
    # Extremely simple heuristic parser as a placeholder for GPT integration
    # Pattern: lines like "Meet John on 2025-10-30 14:00" or "Nov 1 9am - Buy milk"
    events: List[Dict[str, str]] = []
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    for line in lines:
        try:
            # Try to find a datetime expression
            # Search for a date/time substring
            dt_match = re.search(r"(\b\w{3,9}\s\d{1,2}(?:,\s?\d{4})?|\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2}(?:\s?[AP]M)?)?", line, flags=re.IGNORECASE)
            if not dt_match:
                continue
            dt_str = dt_match.group(0)
            dt = dateparser.parse(dt_str, fuzzy=True)
            title = line.replace(dt_str, "").strip(" -–:\t") or "Untitled"
            events.append({"title": title, "start": dt.isoformat()})
        except Exception:
            continue

    # If nothing parsed, create a single note event for today
    if not events and text:
        from datetime import datetime
        events.append({"title": (text[:40] + "…") if len(text) > 40 else text, "start": datetime.utcnow().isoformat()})
    return events


