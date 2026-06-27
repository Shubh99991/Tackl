import React, { useEffect, useState } from 'react';

export default function Dashboard({ refreshTrigger }) {
  const [stats, setStats] = useState({ total_tasks: 0, pending: 0, in_progress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('tackl_token');
    fetch('http://127.0.0.1:8000/api/tasks/', { method: 'GET', headers: { 'Authorization': `Token ${token}` } })
      .then(res => res.json()).then(data => {
        if (Array.isArray(data)) {
          const counts = { total_tasks: data.length, pending: 0, in_progress: 0, completed: 0 };
          data.forEach(t => {
            if (t.status === 'PENDING') counts.pending++;
            else if (t.status === 'IN_PROGRESS') counts.in_progress++;
            else if (t.status === 'COMPLETED') counts.completed++;
          });
          setStats(counts);
        }
        setLoading(false);
      }).catch(() => setLoading(false));
  }, [refreshTrigger]);

  if (loading) return <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Recalibrating workspace analytics...</p>;

  const completionRate = stats.total_tasks > 0 ? Math.round((stats.completed / stats.total_tasks) * 100) : 0;
  const inProgressRate = stats.total_tasks > 0 ? Math.round((stats.in_progress / stats.total_tasks) * 100) : 0;
  const pendingRate = stats.total_tasks > 0 ? Math.round((stats.pending / stats.total_tasks) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <div style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', padding: '24px', borderRadius: '12px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Queue Scope</span>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-title)', marginTop: '8px' }}>{stats.total_tasks}</div>
        </div>
        <div style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', padding: '24px', borderRadius: '12px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--priority-low)', textTransform: 'uppercase' }}>✓ Completed Assets</span>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-title)', marginTop: '8px' }}>{stats.completed}</div>
        </div>
        <div style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', padding: '24px', borderRadius: '12px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--priority-medium)', textTransform: 'uppercase' }}>⚡ In Active Cycles</span>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-title)', marginTop: '8px' }}>{stats.in_progress}</div>
        </div>
        <div style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', padding: '24px', borderRadius: '12px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--priority-high)', textTransform: 'uppercase' }}>⏳ Backlog Backfill</span>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-title)', marginTop: '8px' }}>{stats.pending}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'center', border: '1px solid var(--border-color)', padding: '28px', borderRadius: '12px', backgroundColor: 'var(--bg-app)' }}>
        <div>
          <h4 style={{ margin: '0 0 4px 0', color: 'var(--text-title)', fontSize: '1rem', fontWeight: '700' }}>Pipeline Allocation Density</h4>
          <p style={{ margin: '0 0 24px 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Visual allocation breakdown of outstanding task velocities.</p>

          {stats.total_tasks === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No distribution metrics available.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}><span>Completed Milestones</span><strong>{completionRate}%</strong></div>
                <div style={{ height: '8px', backgroundColor: 'var(--bg-element)', borderRadius: '4px', overflow: 'hidden' }}><div style={{ height: '100%', width: `${completionRate}%`, backgroundColor: 'var(--priority-low)' }} /></div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}><span>Active Engineering Sprints</span><strong>{inProgressRate}%</strong></div>
                <div style={{ height: '8px', backgroundColor: 'var(--bg-element)', borderRadius: '4px', overflow: 'hidden' }}><div style={{ height: '100%', width: `${inProgressRate}%`, backgroundColor: 'var(--priority-medium)' }} /></div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}><span>Awaiting Allocation</span><strong>{pendingRate}%</strong></div>
                <div style={{ height: '8px', backgroundColor: 'var(--bg-element)', borderRadius: '4px', overflow: 'hidden' }}><div style={{ height: '100%', width: `${pendingRate}%`, backgroundColor: 'var(--priority-high)' }} /></div>
              </div>
            </div>
          )}
        </div>
        
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80" 
            alt="Real-time Team Velocity Distribution Chart Telemetry Analytics Graph" 
            style={{ width: '100%', height: '180px', display: 'block', objectFit: 'cover' }}
          />
        </div>
      </div>
    </div>
  );
}