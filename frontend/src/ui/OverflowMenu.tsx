import { useEffect, useState } from 'react';
import FiltersSheet from './FiltersSheet';
import { getDrafts, clearDrafts } from '../shared/drafts';

export default function OverflowMenu() {
  const [open, setOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [drafts, setDrafts] = useState<{ name: string; period: string }[]>([]);
  useEffect(() => { setDrafts(getDrafts()); }, [open]);
  return (
    <div className="overflow">
      <button className="overflow-btn" onClick={() => setOpen(!open)}>⋮</button>
      {open && (
        <div className="overflow-sheet">
          <div className="sheet-title">Drafts</div>
          {drafts.length === 0 && <div className="sheet-empty">No drafts</div>}
          {drafts.map((d, i) => (
            <div key={i} className="sheet-item">{d.name || 'Untitled'} · {d.period || '—'}</div>
          ))}
          {drafts.length > 0 && <button onClick={() => { clearDrafts(); setDrafts([]); }}>Clear drafts</button>}
          <hr />
          <button onClick={() => { setShowFilters(true); setOpen(false); }}>Filters</button>
          <button disabled>Sort by</button>
          <button disabled>Point</button>
          <button>Upgrade to PRO</button>
          <button>Manage calendar</button>
          <button onClick={() => setOpen(false)}>Close</button>
        </div>
      )}
      <FiltersSheet open={showFilters} onClose={() => setShowFilters(false)} />
    </div>
  );
}


