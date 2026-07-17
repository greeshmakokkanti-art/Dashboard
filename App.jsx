import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Page Imports
import Dashboard from './pages/Dashboard/Dashboard';
import ECommerce from './pages/ECommerce/ECommerce';
import ProjectManagement from './pages/ProjectManagement/ProjectManagement';
import TaskBoard from './pages/TaskBoard/TaskBoard';
import CalendarPage from './pages/Calendar/Calendar';
import Chat from './pages/Chat/Chat';
import Mail from './pages/Mail/Mail';
import FileManager from './pages/FileManager/FileManager';
import Contacts from './pages/Contacts/Contacts';
import Notes from './pages/Notes/Notes';
import Auth from './pages/Auth/Auth';
import Profile from './pages/Profile/Profile';
import Timeline from './pages/Timeline/Timeline';

// Gorgeous 404 Page
const NotFound = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '80vh',
    textAlign: 'center',
    gap: '16px',
    padding: '24px'
  }}>
    <h1 style={{ fontSize: '100px', fontWeight: 800, margin: 0, background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>404</h1>
    <h2 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>Lost in Antigravity</h2>
    <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '14px', lineHeight: 1.5 }}>
      The page you are looking for has drifted off into deep space. Check your coordinates and try navigating back.
    </p>
    <a href="#/dashboard" className="btn btn-primary" style={{ marginTop: '12px' }}>
      Return to Dashboard
    </a>
  </div>
);

// App Wrapper to conditional render Shell vs Standalone Auth
const AppContent = () => {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [calendars, setCalendars] = useState([
    { id: 'important', label: 'Important', color: '#fc424a', checked: true },
    { id: 'meeting', label: 'Meeting', color: '#00a8ff', checked: true },
    { id: 'event', label: 'Event', color: '#1b9d4e', checked: true },
    { id: 'work', label: 'Work', color: '#ff9f43', checked: true },
    { id: 'other', label: 'Other', color: '#a0aec0', checked: true }
  ]);

  // If path starts with /auth, render without Sidebar/Navbar shell
  const isAuthRoute = location.pathname.startsWith('/auth');

  if (isAuthRoute) {
    return (
      <Routes>
        <Route path="/auth/*" element={<Auth />} />
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app-container">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed} 
        calendars={calendars}
        setCalendars={setCalendars}
      />
      
      <div className="main-content">
        <Navbar 
          isSidebarCollapsed={isSidebarCollapsed} 
          setIsCollapsed={setIsSidebarCollapsed} 
        />
        
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ecommerce" element={<ECommerce />} />
          <Route path="/projects" element={<ProjectManagement />} />
          <Route path="/tasks" element={<TaskBoard />} />
          <Route path="/calendar" element={<CalendarPage calendars={calendars} setCalendars={setCalendars} />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/mail" element={<Mail />} />
          <Route path="/filemanager" element={<FileManager />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
