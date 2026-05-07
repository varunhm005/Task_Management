import React, { useState, useEffect } from 'react';
import { Task, Priority, Status } from '../types/task';
import { createTaskSchema, CreateTaskFormData } from '../validators/taskValidator';

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (data: CreateTaskFormData) => Promise<void>;
  onClose: () => void;
}

const EMPTY_FORM: CreateTaskFormData = { title: '', description: '', priority: 'medium', status: 'todo' };

export const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onClose }) => {
  const [form, setForm] = useState<CreateTaskFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CreateTaskFormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (task) {
      setForm({ title: task.title, description: task.description, priority: task.priority, status: task.status });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setApiError('');
  }, [task]);

  const validate = (): boolean => {
    const result = createTaskSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.errors.forEach(e => {
        const field = e.path[0] as keyof CreateTaskFormData;
        fieldErrors[field] = e.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setApiError('');
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setApiError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const set = <K extends keyof CreateTaskFormData>(key: K, value: CreateTaskFormData[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" noValidate>
      <div className="form-group">
        <label htmlFor="title">Title <span className="required">*</span></label>
        <input
          id="title"
          type="text"
          value={form.title}
          onChange={e => set('title', e.target.value)}
          className={`form-input ${errors.title ? 'form-input--error' : ''}`}
          placeholder="Enter task title"
          autoFocus
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={form.description ?? ''}
          onChange={e => set('description', e.target.value)}
          className="form-input form-textarea"
          placeholder="Optional description..."
          rows={3}
        />
        {errors.description && <span className="form-error">{errors.description}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority <span className="required">*</span></label>
          <select
            id="priority"
            value={form.priority}
            onChange={e => set('priority', e.target.value as Priority)}
            className="form-input"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          {errors.priority && <span className="form-error">{errors.priority}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={form.status ?? 'todo'}
            onChange={e => set('status', e.target.value as Status)}
            className="form-input"
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      {apiError && <div className="form-api-error">{apiError}</div>}

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onClose} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};
