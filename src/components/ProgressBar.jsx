import React from 'react';

const ProgressBar = ({ 
  value, 
  max, 
  showLabel = true, 
  label = '', 
  className = '' 
}) => {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-end mb-2">
          <span className="text-caption text-neutral-500">{label}</span>
          <span className="text-body font-bold text-primary-600">{percentage}%</span>
        </div>
      )}
      <div className="h-2 w-full bg-primary-100 rounded-pill overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-pill transition-all duration-slow ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="mt-2 text-caption text-neutral-400">
        {value} of {max} hours logged
      </div>
    </div>
  );
};

export default ProgressBar;
