import { useState } from 'react';

export default function SideDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="hamburger" onClick={() => setOpen(true)}>☰</button>
      {open && <div className="drawer-overlay" onClick={() => setOpen(false)} />}
      <aside className={`drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="drawer-title">
            <img src="/dayly-logo.png" alt="DAYLY" />
            <h2>To-Do List</h2>
          </div>
        </div>
        <nav className="drawer-menu">
          <a href="/home">Home</a>
          <a href="/calendars">Calendars</a>
          <a href="/packs">Buy Pack</a>
          <a href="/assistant">Assistant</a>
          <a href="/settings">Settings</a>
          <details>
            <summary>Category</summary>
            <div className="submenu">
              <a>Work</a>
              <a>Personal</a>
              <a>Wishlist</a>
            </div>
          </details>
          <a>Theme</a>
          <a>Widget</a>
          <a>Donate</a>
          <a>Feedback</a>
          <a>FAQ</a>
        </nav>
      </aside>
    </>
  );
}


