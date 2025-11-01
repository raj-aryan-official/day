export default function Settings() {
  return (
    <div className="screen">
      <h2>Settings</h2>
      <div className="list">
        <button>Account Sync</button>
        <button>Widget</button>
        <button>Notifications & Reminders</button>
        <button>Theme</button>
        <button>Sync Calendar</button>
        <button>Task completion tone</button>
      </div>
      <h3>Date & time</h3>
      <div className="list">
        <button>First day of week</button>
        <button>Time format</button>
        <button>Date format</button>
        <button>Task reminder default: 5 min before</button>
      </div>
    </div>
  );
}


