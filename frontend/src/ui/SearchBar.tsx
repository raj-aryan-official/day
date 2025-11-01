type Props = { value: string; onChange: (v: string) => void; onSearch: () => void; placeholder?: string };

export default function SearchBar({ value, onChange, onSearch, placeholder }: Props) {
  return (
    <div className="searchbar">
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder ?? 'Search'} />
      <button className="btn" onClick={onSearch}>Search</button>
    </div>
  );
}


