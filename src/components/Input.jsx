import React from 'react';

const Input = ({ 
  label, 
  error, 
  className = '', 
  id, 
  ...props 
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption text-neutral-600 font-medium">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`
          border bg-white rounded-input px-4 py-3 text-body
          placeholder:text-neutral-300 focus:outline-none focus:ring-2
          transition-all duration-fast
          ${error 
            ? 'border-error ring-error/20 focus:ring-error/30' 
            : 'border-primary-200 ring-primary-300/20 focus:ring-primary-300/30 focus:border-primary-300'
          }
        `}
        {...props}
      />
      {error && (
        <span className="text-caption text-error">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
