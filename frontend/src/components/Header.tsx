import React from 'react';

interface HeaderProps {
  onNewTask: () => void;
  taskCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onNewTask, taskCount }) => (
  <header className="header">
    <div className="header-brand">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
      <div>
        <h1>Task Hub</h1>
        <span className="task-count">{taskCount} tasks</span>
      </div>
    </div>
    <button className="btn btn-primary" onClick={onNewTask}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      New Task
    </button>
  </header>
);
