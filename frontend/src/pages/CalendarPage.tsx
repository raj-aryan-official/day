import { useState } from 'react';
import CalendarView, { CalendarEvent } from '../components/CalendarView';
import FileUploader from '../components/FileUploader';

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  return (
    <div className="screen">
      <header className="page-header">
        <h2>OCTOBER 2025</h2>
      </header>
      <CalendarView events={events} />
      <FileUploader onEventsParsed={(ev) => setEvents((prev) => [...prev, ...ev])} />
      <button className="fab" onClick={() => document.querySelector<HTMLInputElement>('input[type=file]')?.click()}>+</button>
    </div>
  );
}


