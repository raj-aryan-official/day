type Calendar = { id: string; name: string; bullets: string[]; starred?: boolean };

export default function CalendarCard({ calendar, onOpen }: { calendar: Calendar; onOpen: () => void }) {
  return (
    <div className="card" onClick={onOpen} role="button">
      <div className="card-header">
        <div className="title">{calendar.name}</div>
        <div className="star">{calendar.starred ? '★' : '☆'}</div>
      </div>
      <ul className="bullets">
        {calendar.bullets.slice(0, 3).map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}


