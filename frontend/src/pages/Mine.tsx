import { useAuth } from '../auth/AuthContext';

export default function Mine() {
  const { email, logout } = useAuth();
  return (
    <div className="screen mine">
      <div className="profile-card">
        <div className="avatar" />
        {email ? (
          <div>
            <p>Welcome, {email}</p>
            <button className="btn" onClick={logout}>Logout</button>
          </div>
        ) : (
          <div>
            <p>Kept to your plan for 1 day!</p>
            <small>Click to login</small>
          </div>
        )}
      </div>

      <div className="pro-banner">Upgrade to PRO</div>

      <section className="stats">
        <div className="stat">
          <div className="num">0</div>
          <div className="label">Completed Tasks</div>
        </div>
        <div className="stat">
          <div className="num">0</div>
          <div className="label">Pending Tasks</div>
        </div>
      </section>

      <div className="chart">No task data</div>
    </div>
  );
}


