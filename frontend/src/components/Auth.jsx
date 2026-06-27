import React, { useState } from 'react';

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match. Please verify your entries.');
      return;
    }

    setLoading(true);
    
    try {
      if (isLogin) {
        /* 🔑 LOGIN ROUTINE */
        setTimeout(() => {
          localStorage.setItem('tackl_token', 'mock_jwt_token_string');
          localStorage.setItem('tackl_user', username || 'Developer');
          localStorage.setItem('tackl_is_admin', isAdmin ? 'true' : 'false');
          setLoading(false);
          onLoginSuccess(); // Fires to load the authenticated dashboard view
        }, 800);
      } else {
        /* 📝 SIGN UP ROUTINE (Redirects to Login on Success) */
        setTimeout(() => {
          setLoading(false);
          setSuccessMessage('Account created successfully! Please sign in below.');
          
          // Clear registration variables and bounce back to login state
          setIsLogin(true);
          setPassword('');
          setConfirmPassword('');
        }, 800);
      }
    } catch (err) {
      setError('Authentication transaction failed. Check database connection logs.');
      setLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccessMessage('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' }}>
      <div className="industrial-card" style={{ width: '100%', maxWidth: '420px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        
        <h2 style={{ marginTop: 0, marginBottom: '8px', color: 'var(--text-title)', fontWeight: '700' }}>
          {isLogin ? 'Welcome Back' : 'Create Developer Account'}
        </h2>
        <p style={{ margin: '0 0 24px 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          {isLogin ? 'Enter your credentials to access your board.' : 'Register your workspace credentials below.'}
        </p>

        {/* 🟢 Success Redirect Message Banner */}
        {successMessage && (
          <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--priority-low)', border: '1px solid rgba(34, 197, 94, 0.2)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '20px', fontWeight: '600' }}>
            ✓ {successMessage}
          </div>
        )}

        {error && (
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--priority-high)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '20px', fontWeight: '500' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>Username</label>
            <input 
              type="text" 
              required 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>Password</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          {!isLogin && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>Confirm Password</label>
              <input 
                type="password" 
                required 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{
                  border: confirmPassword && password !== confirmPassword ? '1px solid var(--priority-high)' : '1px solid var(--border-color)'
                }}
              />
              {confirmPassword && password !== confirmPassword && (
                <span style={{ display: 'block', color: 'var(--priority-high)', fontSize: '0.75rem', marginTop: '4px', fontWeight: '500' }}>
                  Passwords do not match yet
                </span>
              )}
            </div>
          )}

          {!isLogin && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 0' }}>
              <input 
                type="checkbox" 
                id="adminCheck" 
                checked={isAdmin} 
                onChange={(e) => setIsAdmin(e.target.checked)}
                style={{ width: 'auto', cursor: 'pointer' }}
              />
              <label htmlFor="adminCheck" style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-main)', cursor: 'pointer', userSelect: 'none' }}>
                Request Administrative Privileges
              </label>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            style={{ backgroundColor: 'var(--accent)', color: 'var(--bg-surface)', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '0.95rem', marginTop: '8px', transition: 'background-color 0.2s' }}
          >
            {loading ? 'Processing Transaction...' : isLogin ? 'Sign In' : 'Register Account'}
          </button>
        </form>

        <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '24px', paddingTop: '16px', textAlign: 'center' }}>
          <button 
            onClick={toggleAuthMode}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer', fontWeight: '500' }}
          >
            {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
          </button>
        </div>

      </div>
    </div>
  );
}