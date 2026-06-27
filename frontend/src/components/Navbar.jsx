import React from 'react';

export default function Navbar({ 
  isAuthenticated, 
  user, 
  isAdmin, 
  viewMode, 
  setViewMode, 
  theme, 
  toggleTheme, 
  handleLogout, 
  onLaunchWorkspace 
}) {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)' }}>
      {/* Brand & Internal Segment Toggles */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.5px', color: 'var(--text-title)' }}>
          🛠️ TACKL<span style={{ color: 'var(--accent)', fontWeight: '400' }}>.engine</span>
        </h1>
        
        {isAuthenticated && (
          <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-element)', padding: '4px', borderRadius: '8px' }}>
            <button 
              onClick={() => setViewMode('board')}
              style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', backgroundColor: viewMode === 'board' ? 'var(--bg-surface)' : 'transparent', color: viewMode === 'board' ? 'var(--text-title)' : 'var(--text-muted)' }}
            >
              Sprint Board
            </button>
            <button 
              onClick={() => setViewMode('dashboard')}
              style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', backgroundColor: viewMode === 'dashboard' ? 'var(--bg-surface)' : 'transparent', color: viewMode === 'dashboard' ? 'var(--text-title)' : 'var(--text-muted)' }}
            >
              Telemetry Dashboard
            </button>
          </div>
        )}
      </div>

      {/* Control Utility Core */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button 
          onClick={toggleTheme}
          style={{ background: 'var(--bg-element)', border: '1px solid var(--border-color)', color: 'var(--text-main)', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem' }}
        >
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>

        {isAuthenticated ? (
          <>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-title)' }}>{user}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{isAdmin ? 'Super Admin Privileges' : 'Standard Node User'}</div>
            </div>
            <button 
              onClick={handleLogout}
              style={{ backgroundColor: 'transparent', border: '1px solid var(--border-color)', padding: '8px 14px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600', color: 'var(--priority-high)', cursor: 'pointer' }}
            >
              Disconnect
            </button>
          </>
        ) : (
          <button 
            onClick={onLaunchWorkspace}
            style={{ backgroundColor: 'var(--text-title)', color: 'var(--bg-surface)', border: 'none', padding: '10px 18px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            Launch Workspace →
          </button>
        )}
      </div>
    </nav>
  );
}