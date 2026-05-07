import React from 'react';
import { Task } from '../types/task';

interface TaskStatsProps {
  tasks: Task[];
}

export const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const todo = tasks.filter(t => t.status === 'todo').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const done = tasks.filter(t => t.status === 'done').length;
  const high = tasks.filter(t => t.priority === 'high').length;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value">{todo}</span>
        <span className="stat-label">To Do</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-value--progress">{inProgress}</span>
        <span className="stat-label">In Progress</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-value--done">{done}</span>
        <span className="stat-label">Done</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-value--high">{high}</span>
        <span className="stat-label">High Priority</span>
      </div>
    </div>
  );
};
