export default function PackCard({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="card pack" onClick={onOpen} role="button">
      <div className="title">All Packs</div>
      <div className="hint">Browse curated templates</div>
    </div>
  );
}


