import { useNavigate } from 'react-router-dom';
import ScheduleModal from '../ui/ScheduleModal';
import { saveDraft } from '../shared/drafts';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function AIPlanner() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false as any);
  return (
    <div className="screen ai">
      <ul className="day-list">
        {days.map(d => (
          <li key={d}>{d}<span className="ticks" /></li>
        ))}
      </ul>
      <div className="ai-actions">
        <button className="btn ghost" onClick={() => nav(-1)}>Modify</button>
        <button className="btn" onClick={() => setOpen(true)}>Continue</button>
      </div>
      <ScheduleModal open={!!open} onClose={(action, data) => {
        setOpen(false);
        if (action === 'draft' && data) saveDraft(data);
        if (action === 'save') nav('/calendar');
      }} />
    </div>
  );
}


