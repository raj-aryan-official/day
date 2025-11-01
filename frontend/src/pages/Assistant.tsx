import { useNavigate } from 'react-router-dom';

const chips = ['Gym','Diet','Food','Party','More'];

export default function Assistant() {
  const nav = useNavigate();
  return (
    <div className="screen">
      <div className="assistant-hero">
        <img src="/dayly-logo.png" alt="AI" />
        <p>Experts and I will help you!</p>
      </div>
      <div className="chips">
        {chips.map(c => <button key={c} className="chip">{c}</button>)}
      </div>
      <div className="bottom-cta">
        <button className="btn" onClick={() => nav('/ai')}>Ask AI NAME</button>
      </div>
    </div>
  );
}


