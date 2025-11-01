import { NavLink, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="bottom-nav">
      <NavLink to="/tasks" className={pathname.startsWith('/tasks') ? 'active' : ''}>
        <span className="icon">≡</span>
        <span>Tasks</span>
      </NavLink>
      <NavLink to="/calendar" className={pathname.startsWith('/calendar') ? 'active' : ''}>
        <span className="icon">📅</span>
        <span>Calendar</span>
      </NavLink>
      <NavLink to="/mine" className={pathname.startsWith('/mine') ? 'active' : ''}>
        <span className="icon">👤</span>
        <span>Mine</span>
      </NavLink>
    </nav>
  );
}


