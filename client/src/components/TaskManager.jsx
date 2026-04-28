import React, { useState, useEffect } from 'react';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });

  useEffect(() => {
    fetch('http://localhost:5000/api/tasks')
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Error fetching tasks:', err));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.description) return;
    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      if (response.ok) {
        const savedTask = await response.json();
        setTasks((prevTasks) => [...prevTasks, savedTask]);
        setNewTask({ title: '', description: '' });
      }
    } catch (err) {
      console.error('Error creating task:', err);
    }
  };

  const handleToggle = async (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        const updated = await response.json();
        setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
      }
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };


  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', padding: '20px' }}>
      {/* Create Task Form */}
      <form onSubmit={handleSubmit} style={{ background: 'var(--code-bg)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '40px', boxShadow: 'var(--shadow)' }}>
        <h2 style={{ margin: '0 0 20px', color: 'var(--text-h)' }}>Add New Task</h2>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Title</label>
          <input type="text" name="title" value={newTask.title} onChange={handleInputChange} placeholder="What needs to be done?" style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--bg)', color: 'var(--text)', fontSize: '16px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Description</label>
          <textarea name="description" value={newTask.description} onChange={handleInputChange} placeholder="Add some details..." rows="3" style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', borderRadius: '6px', background: 'var(--bg)', color: 'var(--text)', fontSize: '16px', boxSizing: 'border-box', resize: 'vertical' }} />
        </div>
        <button type="submit" style={{ background: 'var(--accent)', color: '#fff', padding: '12px 24px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
          Create Task
        </button>
      </form>

      {/* Task List */}
      <div>
        <h2 style={{ color: 'var(--text-h)', marginBottom: '20px' }}>Your Tasks</h2>
        {tasks.length === 0 ? (
          <p style={{ color: 'var(--text)', fontStyle: 'italic' }}>No tasks found. Create one above!</p>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {tasks.map((task) => (
              <div key={task._id} style={{ background: 'var(--bg)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'flex-start', gap: '16px', opacity: task.status === 'Completed' ? 0.6 : 1 }}>
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={task.status === 'Completed'}
                  onChange={() => handleToggle(task)}
                  style={{ width: '20px', height: '20px', marginTop: '4px', cursor: 'pointer', accentColor: 'var(--accent)' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: '0', color: 'var(--text-h)', fontSize: '20px', textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>{task.title}</h3>
                    <span style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', background: task.status === 'Completed' ? '#d4edda' : 'var(--accent-bg)', color: task.status === 'Completed' ? '#155724' : 'var(--accent)', border: `1px solid ${task.status === 'Completed' ? '#c3e6cb' : 'var(--accent-border)'}` }}>
                      {task.status}
                    </span>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '16px', lineHeight: '1.5' }}>{task.description}</p>
                  <button
                    onClick={() => handleDelete(task._id)}
                    style={{ background: '#e74c3c', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer', fontSize: '13px', marginTop: '8px', alignSelf: 'flex-end' }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>


            ))}
          </div>
        )
        }
      </div >
    </div >
  );
};

export default TaskManager;