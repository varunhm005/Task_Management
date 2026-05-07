import React from 'react';
import { FilterStatus, FilterPriority } from '../types/task';

interface FilterBarProps {
  filterStatus: FilterStatus;
  filterPriority: FilterPriority;
  onStatusChange: (s: FilterStatus) => void;
  onPriorityChange: (p: FilterPriority) => void;
  resultCount: number;
}

const STATUS_OPTIONS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

const PRIORITY_OPTIONS: { value: FilterPriority; label: string }[] = [
  { value: 'all', label: 'All Priority' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export const FilterBar: React.FC<FilterBarProps> = ({ filterStatus, filterPriority, onStatusChange, onPriorityChange, resultCount }) => (
  <div className="filter-bar">
    <div className="filter-selects">
      <select
        value={filterStatus}
        onChange={e => onStatusChange(e.target.value as FilterStatus)}
        className="filter-select"
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <select
        value={filterPriority}
        onChange={e => onPriorityChange(e.target.value as FilterPriority)}
        className="filter-select"
        aria-label="Filter by priority"
      >
        {PRIORITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
    <span className="result-count">{resultCount} result{resultCount !== 1 ? 's' : ''}</span>
  </div>
);
