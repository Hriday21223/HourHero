import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  accent = false,
  ...props 
}) => {
  const variants = {
    default: 'bg-earth-100 border-primary-200 shadow-card',
    elevated: 'bg-white border-primary-200 shadow-card-elevated',
    achievement: 'bg-gold-100 border-gold-200 shadow-glow-gold',
    compact: 'bg-earth-100 border-primary-200 shadow-card p-4',
    clickable: 'bg-earth-100 border-primary-200 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-normal cursor-pointer',
  };

  const padding = variant === 'compact' ? '' : 'p-6';

  return (
    <div 
      className={`
        relative overflow-hidden border rounded-card 
        ${variants[variant]} 
        ${padding} 
        ${className}
      `}
      {...props}
    >
      {accent && (
        <div className={`absolute top-0 left-0 right-0 h-[3px] ${variant === 'achievement' ? 'bg-gold-400' : 'bg-primary-400'}`} />
      )}
      {children}
    </div>
  );
};

export default Card;
