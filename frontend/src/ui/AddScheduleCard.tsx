export default function AddScheduleCard({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="card add-card" onClick={onAdd} role="button">
      <div className="plus">+</div>
      <div className="title">Add your new schedule</div>
    </div>
  );
}


