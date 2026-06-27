import React, { useEffect, useState } from 'react';

export default function TaskList({ refreshTrigger, onTaskUpdated }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('tackl_token');
    fetch('http://127.0.0.1:8000/api/tasks/', { method: 'GET', headers: { 'Authorization': `Token ${token}` } })
      .then(res => res.json()).then(data => { setTasks(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [refreshTrigger]);

  const handleStatusChange = async (id, currentStatus) => {
    const token = localStorage.getItem('tackl_token');
    await fetch(`http://127.0.0.1:8000/api/tasks/${id}/`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'Authorization': `Token ${token}` }, body: JSON.stringify({ status: currentStatus }) });
    onTaskUpdated();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Archive this task record permanently?')) return;
    const token = localStorage.getItem('tackl_token');
    await fetch(`http://127.0.0.1:8000/api/tasks/${id}/`, { method: 'DELETE', headers: { 'Authorization': `Token ${token}` } });
    onTaskUpdated();
  };

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(searchTitle.toLowerCase()) && (filterStatus === '' || t.status === filterStatus) && (filterPriority === '' || t.priority === filterPriority));
  const getPriorityStyle = (p) => p === 'HIGH' ? { color: 'var(--priority-high)', backgroundColor: 'rgba(239, 68, 68, 0.08)' } : p === 'MEDIUM' ? { color: 'var(--priority-medium)', backgroundColor: 'rgba(249, 115, 22, 0.08)' } : { color: 'var(--priority-low)', backgroundColor: 'rgba(34, 197, 94, 0.08)' };

  if (loading) return <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Synchronizing pipeline board...</p>;

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
        <input type="text" value={searchTitle} onChange={(e) => setSearchTitle(e.target.value)} style={{ flex: 2, minWidth: '200px' }} />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ flex: 1, minWidth: '130px' }}><option value="">All Statuses</option><option value="PENDING">Pending</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option></select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} style={{ flex: 1, minWidth: '130px' }}><option value="">All Severities</option><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select>
      </div>

      {filteredTasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <img 
            src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=250&q=80" 
            alt="Clean Dashboard Workspace Queue State" 
            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-color)', opacity: 0.7 }}
          />
          <div style={{ fontSize: '0.9rem' }}>No active requirements found matching criteria.</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredTasks.map(task => (
            <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', border: '1px solid var(--border-color)', borderRadius: '10px', backgroundColor: 'var(--bg-surface)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', padding: '4px 8px', borderRadius: '4px', ...getPriorityStyle(task.priority) }}>{task.priority}</span>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--text-title)', fontSize: '0.95rem', fontWeight: '600' }}>{task.title}</h4>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{task.description}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <div>📅 {task.due_date}</div>
                  <div style={{ fontSize: '0.75rem', marginTop: '2px' }}>👤 {task.assigned_to_username || `ID: ${task.assigned_to || 'Unassigned'}`}</div>
                </div>
                <select value={task.status} onChange={(e) => handleStatusChange(task.id, e.target.value)} style={{ width: 'auto', padding: '6px 12px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', borderRadius: '6px' }}><option value="PENDING">Pending</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option></select>
                <button onClick={() => handleDelete(task.id)} style={{ background: 'none', border: 'none', color: 'var(--priority-high)', cursor: 'pointer', fontSize: '1.1rem' }}>✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}