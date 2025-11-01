import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './pages/Splash';
import Tasks from './pages/Tasks';
import CalendarPage from './pages/CalendarPage';
import Mine from './pages/Mine';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Calendars from './pages/Calendars';
import Packs from './pages/Packs';
import AIPlanner from './pages/AIPlanner';
import Settings from './pages/Settings';
import Assistant from './pages/Assistant';
import BottomNav from './layout/BottomNav';
import SideDrawer from './layout/SideDrawer';
import { AuthProvider } from './auth/AuthContext';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 1800);
    return () => clearTimeout(t);
  }, []);

  if (showSplash) return <Splash />;

  return (
    <AuthProvider>
      <BrowserRouter>
        <SideDrawer />
        <div className="page-wrap">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/calendars" element={<Calendars />} />
            <Route path="/packs" element={<Packs />} />
            <Route path="/ai" element={<AIPlanner />} />
            <Route path="/create" element={<AIPlanner />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/mine" element={<Mine />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/assistant" element={<Assistant />} />
          </Routes>
        </div>
        <BottomNav />
      </BrowserRouter>
    </AuthProvider>
  );
}


