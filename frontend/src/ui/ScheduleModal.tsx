import { useState } from 'react';

export default function ScheduleModal({ open, onClose }: { open: boolean; onClose: (action?: 'save' | 'draft', data?: { name: string; period: string }) => void }) {
  const [name, setName] = useState('');
  const [period, setPeriod] = useState('');
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={() => onClose()}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Create Calendar</h3>
        <input placeholder="Calendar name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Time period" value={period} onChange={e => setPeriod(e.target.value)} />
        <div className="row">
          <button className="btn" onClick={() => onClose('save', { name, period })}>Save</button>
          <button className="btn ghost" onClick={() => onClose('draft', { name, period })}>Save to draft</button>
        </div>
      </div>
    </div>
  );
}


