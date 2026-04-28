import React from 'react';
import './App.css';
import TaskManager from './components/TaskManager';

function App() {
  return (
    <div style={{ width: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h1 style={{ color: 'var(--accent)' }}>MERN Task Manager</h1>
      <TaskManager />
    </div>
  );
}

export default App;
