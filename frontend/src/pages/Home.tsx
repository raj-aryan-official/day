import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../ui/SearchBar';
import CalendarCard from '../ui/CalendarCard';
import PackCard from '../ui/PackCard';
import AddScheduleCard from '../ui/AddScheduleCard';
import OverflowMenu from '../ui/OverflowMenu';
import { demoCalendars } from '../shared/demoCalendars';
import ScheduleModal from '../ui/ScheduleModal';
import { saveDraft } from '../shared/drafts';

export default function Home() {
  const nav = useNavigate();
  const [query, setQuery] = useState('');
  const today = useMemo(() => new Date(), []);
  const [openCreate, setOpenCreate] = useState(false);
  const weekday = today.toLocaleDateString(undefined, { weekday: 'long' });
  const dateStr = today.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });

  const filtered = demoCalendars.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).slice(0, 2);

  return (
    <div className="screen home">
      <header className="home-header">
        <div className="brand">
          <img src="/dayly-logo.png" alt="DAYLY" />
          <h2>DAYLY</h2>
        </div>
        <button className="profile-btn" onClick={() => nav('/mine')}>👤</button>
      </header>

      <SearchBar value={query} onChange={setQuery} onSearch={() => void 0} placeholder="Search your worklist" />

      <div className="home-subhead">
        <div>
          <div className="hello">Hi!</div>
          <div className="discipline">Be disciplined</div>
        </div>
        <div className="today">{dateStr} · {weekday}</div>
      </div>

      <section className="home-grid">
        {filtered.map(c => (
          <CalendarCard key={c.id} calendar={c} onOpen={() => nav(`/calendar?name=${encodeURIComponent(c.name)}`)} />
        ))}
        <PackCard onOpen={() => nav('/packs')} />
        <AddScheduleCard onAdd={() => setOpenCreate(true)} />
      </section>

      <OverflowMenu />
      <ScheduleModal
        open={openCreate}
        onClose={(action, data) => {
          setOpenCreate(false);
          if (action === 'draft' && data) saveDraft(data);
          if (action === 'save') nav('/calendar');
        }}
      />
    </div>
  );
}


