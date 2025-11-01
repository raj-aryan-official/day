export default function FiltersSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Filters</h3>
        <label><input type="checkbox" /> Show favorites only</label>
        <label><input type="checkbox" /> Include packs</label>
        <button className="btn" onClick={onClose}>Apply</button>
      </div>
    </div>
  );
}


