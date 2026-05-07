import React, { useState, useRef } from 'react';
import { Task, Status } from '../types/task';
import { TaskCard } from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  loading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
}

const COLUMNS: { status: Status; label: string; colorClass: string }[] = [
  { status: 'todo',        label: 'To Do',       colorClass: 'col--todo' },
  { status: 'in-progress', label: 'In Progress',  colorClass: 'col--progress' },
  { status: 'done',        label: 'Done',         colorClass: 'col--done' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, loading, onEdit, onDelete, onStatusChange }) => {
  const [dragOverCol, setDragOverCol] = useState<Status | null>(null);
  const draggingId = useRef<string | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    draggingId.current = taskId;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e: React.DragEvent, colStatus: Status) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverCol(colStatus);
  };

  const handleDrop = (e: React.DragEvent, colStatus: Status) => {
    e.preventDefault();
    setDragOverCol(null);
    const taskId = draggingId.current ?? e.dataTransfer.getData('text/plain');
    if (!taskId) return;
    const task = tasks.find(t => t.id === taskId);
    if (task && task.status !== 'done' && task.status !== colStatus) {
      onStatusChange(taskId, colStatus);
    }
    draggingId.current = null;
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) {
      setDragOverCol(null);
    }
  };

  if (loading) {
    return (
      <div className="task-list-empty">
        <div className="spinner" />
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="kanban-board">
      {COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.status);
        const isOver = dragOverCol === col.status;

        return (
          <div
            key={col.status}
            className={`kanban-col ${col.colorClass} ${isOver ? 'kanban-col--over' : ''}`}
            onDragOver={e => handleDragOver(e, col.status)}
            onDrop={e => handleDrop(e, col.status)}
            onDragLeave={handleDragLeave}
          >
            <div className="kanban-col-header">
              <div className="kanban-col-title">
                <span className={`kanban-col-dot ${col.colorClass}-dot`} />
                {col.label}
              </div>
              <span className="kanban-col-count">{colTasks.length}</span>
            </div>

            <div className="kanban-col-body">
              {colTasks.length === 0 ? (
                <div className={`kanban-empty ${isOver ? 'kanban-empty--over' : ''}`}>
                  Drop here
                </div>
              ) : (
                colTasks.map(task => (
                  <div
                    key={task.id}
                    draggable={task.status !== 'done'}
                    onDragStart={task.status !== 'done' ? e => handleDragStart(e, task.id) : undefined}
                    className={`kanban-card-wrapper ${task.status === 'done' ? 'kanban-card-wrapper--locked' : ''}`}
                  >
                    <TaskCard
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onStatusChange={onStatusChange}
                      hideStatusBadge
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
