import React from 'react';

const BackgroundGrid = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] opacity-10">
      <svg height="100%" width="100%">
        <defs>
          <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#00FFFF" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect fill="url(#grid)" height="100%" width="100%" />
      </svg>
    </div>
  );
};

export default BackgroundGrid;