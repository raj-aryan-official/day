import SearchBar from '../ui/SearchBar';
import { useState } from 'react';

const packs = [
  { id: 'gym', name: 'Gym pack', price: '40 ₹' },
  { id: 'food', name: 'Food pack', price: '40 ₹' },
  { id: 'diet', name: 'Diet pack', price: '40 ₹' },
  { id: 'all', name: 'All pack', price: '500 ₹' }
];

export default function Packs() {
  const [q, setQ] = useState('');
  const view = packs.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="screen">
      <h2>All packs</h2>
      <SearchBar value={q} onChange={setQ} onSearch={() => void 0} />
      <div className="grid-tiles">
        {view.map(p => (
          <div key={p.id} className="card pack">
            <div className="title">{p.name}</div>
            <div className="price">{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}


