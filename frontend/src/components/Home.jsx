import React from 'react';

export default function Home({ onLaunch }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column' }}>
      
      {/* Hero Central Block */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        
        <span style={{ backgroundColor: 'var(--bg-element)', border: '1px solid var(--border-color)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '24px' }}>
          Engineered for High-Performance Teams
        </span>
        
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--text-title)', margin: '0 0 20px 0', letterSpacing: '-1.5px', lineHeight: '1.1' }}>
          The minimal sprint platform <br />to ship milestones faster.
        </h1>
        
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', margin: '0 0 40px 0', lineHeight: '1.6', maxWidth: '600px' }}>
          Track requirements, map engineering velocity, and enforce clear role permissions. An industrial tool designed to eliminate pipeline confusion.
        </p>

        <div style={{ marginBottom: '50px' }}>
          <button 
            onClick={onLaunch}
            style={{ backgroundColor: 'var(--text-title)', color: 'var(--bg-surface)', border: 'none', padding: '14px 28px', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          >
            Get Started for Free
          </button>
        </div>

        {/* 💻 Responsive App Dashboard Preview Graphic */}
        <div style={{ width: '100%', maxWidth: '850px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.06)', backgroundColor: 'var(--bg-surface)' }}>
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" 
            alt="Sprint Platform Workspace Analytics Telemetry Dashboard" 
            style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
          />
        </div>

      </main>

      {/* Value Features Row */}
      <footer style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)', padding: '60px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <img 
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=300&q=80" 
              alt="Role permissions layout" 
              style={{ width: '100%', height: '160px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border-color)' }}
            />
            <div>
              <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-title)', fontWeight: '700', fontSize: '1.05rem' }}>🔒 Role-Based Scope</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Isolate visibility profiles between corporate administrators and distributed team users securely.</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80" 
              alt="Data distribution chart analytics" 
              style={{ width: '100%', height: '160px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border-color)' }}
            />
            <div>
              <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-title)', fontWeight: '700', fontSize: '1.05rem' }}>📊 Built-in Analytics</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Monitor high-level project volume metrics and task distributions using native tracking hooks.</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80" 
              alt="Dark and light theme dynamic switch interface" 
              style={{ width: '100%', height: '160px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border-color)' }}
            />
            <div>
              <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-title)', fontWeight: '700', fontSize: '1.05rem' }}>🌗 Adaptive Modes</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Toggle between high-contrast dark environments and clean industrial light typography spaces seamlessly.</p>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}