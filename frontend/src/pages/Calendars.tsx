import { useState } from 'react';
import { demoCalendars } from '../shared/demoCalendars';
import CalendarCard from '../ui/CalendarCard';
import AddScheduleCard from '../ui/AddScheduleCard';
import { useNavigate } from 'react-router-dom';

export default function Calendars() {
  const [items] = useState(demoCalendars);
  const nav = useNavigate();
  return (
    <div className="screen">
      <h2>Calendars</h2>
      <div className="grid-tiles">
        {items.map(c => (
          <CalendarCard key={c.id} calendar={c} onOpen={() => nav(`/calendar?name=${encodeURIComponent(c.name)}`)} />
        ))}
        <div className="card pack" onClick={() => nav('/packs')}>
          <div className="title">Packs</div>
        </div>
        <AddScheduleCard onAdd={() => nav('/ai')} />
      </div>
    </div>
  );
}


