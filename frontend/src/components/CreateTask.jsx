import React, { useState } from 'react';

export default function CreateTask({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [dueDate, setDueDate] = useState('');
  const [assignee, setAssignee] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (new Date(dueDate) < new Date().setHours(0,0,0,0)) {
      alert("Due date cannot be mapped to the past.");
      return;
    }
    setLoading(true);
    const token = localStorage.getItem('tackl_token');
    try {
      const response = await fetch('http://127.0.0.1:8000/api/tasks/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Token ${token}` },
        body: JSON.stringify({ title, description: desc, priority, due_date: dueDate, assigned_to: assignee || null })
      });
      if (response.ok) {
        setTitle(''); setDesc(''); setPriority('MEDIUM'); setDueDate(''); setAssignee('');
        onTaskCreated();
      }
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <img 
        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" 
        alt="System Component Mapping" 
        style={{ width: '100%', height: '100px', borderRadius: '8px', objectFit: 'cover', opacity: 0.8, border: '1px solid var(--border-color)' }}
      />
      <div>
        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>Task Title</label>
        <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>Technical Parameters</label>
        <textarea required rows="3" value={desc} onChange={(e) => setDesc(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-element)', color: 'var(--text-main)', fontFamily: 'inherit', resize: 'none' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>Assignee ID</label>
          <input type="number" value={assignee} onChange={(e) => setAssignee(e.target.value)} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>Due Date</label>
          <input type="date" required value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>Severity Level</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {['LOW', 'MEDIUM', 'HIGH'].map((lvl) => (
            <button key={lvl} type="button" onClick={() => setPriority(lvl)} style={{ padding: '10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer', border: priority === lvl ? '1px solid var(--text-title)' : '1px solid var(--border-color)', backgroundColor: priority === lvl ? 'var(--text-title)' : 'var(--bg-element)', color: priority === lvl ? 'var(--bg-surface)' : 'var(--text-muted)' }}>{lvl}</button>
          ))}
        </div>
      </div>
      <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', backgroundColor: 'var(--accent)', color: 'var(--bg-surface)', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer' }}>
        {loading ? 'Dispatched Pipeline...' : '✓ Deploy Requirement'}
      </button>
    </form>
  );
}