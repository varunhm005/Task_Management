import React from 'react';
import { Task, Status } from '../types/task';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
  hideStatusBadge?: boolean;
}

const PRIORITY_CONFIG = {
  high: { label: 'High', className: 'priority-high' },
  medium: { label: 'Medium', className: 'priority-medium' },
  low: { label: 'Low', className: 'priority-low' },
};

const STATUS_CONFIG = {
  'todo': { label: 'To Do', className: 'status-todo' },
  'in-progress': { label: 'In Progress', className: 'status-in-progress' },
  'done': { label: 'Done', className: 'status-done' },
};

const STATUS_TRANSITIONS: Record<Status, Status> = {
  'todo': 'in-progress',
  'in-progress': 'done',
  'done': 'todo',
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange, hideStatusBadge = false }) => {
  const priority = PRIORITY_CONFIG[task.priority];
  const status = STATUS_CONFIG[task.status];
  const nextStatus = STATUS_TRANSITIONS[task.status];

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete "${task.title}"?`)) onDelete(task.id);
  };

  return (
    <div className={`task-card ${task.status === 'done' ? 'task-card--done' : ''}`}>
      <div className="task-card-header">
        <div className="task-badges">
          <span className={`badge priority-badge ${priority.className}`}>{priority.label}</span>
          {!hideStatusBadge && <span className={`badge status-badge ${status.className}`}>{status.label}</span>}
        </div>
        <div className="task-card-actions">
          <button className="icon-btn" onClick={() => onEdit(task)} aria-label="Edit task" title="Edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button className="icon-btn icon-btn--danger" onClick={handleDelete} aria-label="Delete task" title="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
              <path d="M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
            </svg>
          </button>
        </div>
      </div>
      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-card-footer">
        <span className="task-date">
          {new Date(task.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
        {task.status !== 'done' && (
          <button
            className="btn btn-sm btn-outline"
            onClick={() => onStatusChange(task.id, nextStatus)}
            title={`Move to ${nextStatus}`}
          >
            → {STATUS_CONFIG[nextStatus].label}
          </button>
        )}
      </div>
    </div>
  );
};
