import { useState } from 'react';
import FileUploader from '../components/FileUploader';
import type { CalendarEvent } from '../components/CalendarView';

const CATEGORIES = ['All', 'Work', 'Personal', 'Wishlist'];

export default function Tasks() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [active, setActive] = useState('All');

  return (
    <div className="screen">
      <header className="topbar">
        <div className="chips">
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>
      </header>

      <div className="empty-illustration">
        <img src="/illustration.svg" alt="empty" />
      </div>

      <div className="prompt-card">
        <p>Click here to create your first task.</p>
      </div>

      <FileUploader onEventsParsed={setEvents} />

      <button className="fab" onClick={() => document.querySelector<HTMLInputElement>('input[type=file]')?.click()}>+</button>
    </div>
  );
}


