import React from 'react';

export type ViewMode = 'grid' | 'board';

interface ViewToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ViewToggle: React.FC<ViewToggleProps> = ({ viewMode, onChange }) => (
  <div className="view-toggle" role="group" aria-label="Switch view">
    <button
      className={`view-toggle-btn ${viewMode === 'grid' ? 'view-toggle-btn--active' : ''}`}
      onClick={() => onChange('grid')}
      title="Grid view"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
      </svg>
      Grid
    </button>
    <button
      className={`view-toggle-btn ${viewMode === 'board' ? 'view-toggle-btn--active' : ''}`}
      onClick={() => onChange('board')}
      title="Board view"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="5" height="18" /><rect x="10" y="3" width="5" height="18" />
        <rect x="17" y="3" width="5" height="18" />
      </svg>
      Board
    </button>
  </div>
);
