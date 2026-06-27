import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import CreateTask from './components/CreateTask';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('tackl_token'));
  const [user, setUser] = useState(localStorage.getItem('tackl_user'));
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('tackl_is_admin') === 'true');
  const [viewMode, setViewMode] = useState('board');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [theme, setTheme] = useState(localStorage.getItem('tackl_theme') || 'light');
  const [showWorkspace, setShowWorkspace] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tackl_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  const handleLoginSuccess = () => {
    setToken(localStorage.getItem('tackl_token'));
    setUser(localStorage.getItem('tackl_user'));
    setIsAdmin(localStorage.getItem('tackl_is_admin') === 'true');
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
    setIsAdmin(false);
    setShowWorkspace(false);
  };

  const renderGlobalNavbar = () => (
    <Navbar 
      isAuthenticated={!!token}
      user={user}
      isAdmin={isAdmin}
      viewMode={viewMode}
      setViewMode={setViewMode}
      theme={theme}
      toggleTheme={toggleTheme}
      handleLogout={handleLogout}
      onLaunchWorkspace={() => setShowWorkspace(true)}
    />
  );

  // Unauthenticated routing guards
  if (!token) {
    if (!showWorkspace) {
      return (
        <div style={{ backgroundColor: 'var(--bg-app)', minHeight: '100vh' }}>
          {renderGlobalNavbar()}
          <Home onLaunch={() => setShowWorkspace(true)} />
        </div>
      );
    }
    return (
      <div style={{ backgroundColor: 'var(--bg-app)', minHeight: '100vh' }}>
        {renderGlobalNavbar()}
        <Auth onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-app)', minHeight: '100vh', color: 'var(--text-main)' }}>
      {renderGlobalNavbar()}

      <main style={{ padding: '40px', maxWidth: '1400px', margin: '0 auto' }}>
        {viewMode === 'dashboard' ? (
          <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '36px', borderRadius: '16px' }}>
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ marginTop: 0, marginBottom: '6px', color: 'var(--text-title)', fontWeight: '800', letterSpacing: '-0.5px' }}>System Performance Telemetry</h2>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Real-time execution weight distribution and pipeline task diagnostics.</p>
            </div>
            <Dashboard refreshTrigger={refreshTrigger} />
          </div>
        ) : (
          /* 📋 Split Board Grid Layout (Now open to everyone by default) */
          <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '40px', alignItems: 'start' }}>
            
            {/* Left Column: Persistent Create Task Module */}
            <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '28px', borderRadius: '16px', position: 'sticky', top: '100px' }}>
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ marginTop: 0, marginBottom: '4px', color: 'var(--text-title)', fontWeight: '800', letterSpacing: '-0.4px' }}>Deploy Component</h3>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Inject explicit task requirements and dependencies.</p>
              </div>
              <CreateTask onTaskCreated={triggerRefresh} />
            </div>

            {/* Right Column: Live Sprint Queue Stream */}
            <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '28px', borderRadius: '16px' }}>
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ marginTop: 0, marginBottom: '4px', color: 'var(--text-title)', fontWeight: '800', letterSpacing: '-0.4px' }}>Active Sprint Engine Queue</h3>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Currently tracked records deployed to the workspace cluster.</p>
              </div>
              <TaskList refreshTrigger={refreshTrigger} onTaskUpdated={triggerRefresh} />
            </div>

          </div>
        )}
      </main>
    </div>
  );
}

export default App;