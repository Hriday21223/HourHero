import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  loading = false,
  disabled = false,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-fast active:scale-[0.97] rounded-button disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100';
  
  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-400 active:bg-primary-600',
    secondary: 'bg-transparent border border-primary-300 text-primary-600 hover:bg-primary-50 active:bg-primary-100',
    ghost: 'bg-transparent text-primary-500 hover:bg-primary-50 active:bg-primary-100',
    success: 'bg-success text-white hover:bg-primary-400 active:bg-primary-600',
    danger: 'bg-error text-white hover:bg-earth-600 active:bg-earth-700',
    gold: 'bg-gold-400 text-neutral-800 hover:bg-gold-300 active:bg-gold-500',
  };

  const sizes = {
    sm: 'px-4 py-2 text-body-sm',
    md: 'px-5 py-2.5 text-body',
    lg: 'px-8 py-3 text-body-lg',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      {children}
    </button>
  );
};

export default Button;
