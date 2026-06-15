import React from 'react';

const Badge = ({ 
  icon: Icon, 
  label, 
  status = 'earned', 
  size = 'md',
  className = '' 
}) => {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-xl',
  };

  const statusStyles = {
    earned: 'bg-gradient-to-br from-gold-300 to-gold-400 text-neutral-800 shadow-glow-gold',
    locked: 'bg-neutral-100 border-2 border-dashed border-neutral-300 text-neutral-400 opacity-40',
    'in-progress': 'bg-white border-2 border-primary-200 text-primary-500',
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div 
        className={`
          ${sizes[size]} 
          ${statusStyles[status]} 
          rounded-full flex items-center justify-center transition-all duration-normal
          ${status === 'earned' ? 'hover:scale-110' : ''}
        `}
      >
        {Icon ? <Icon size={size === 'sm' ? 16 : size === 'md' ? 24 : 32} /> : <span>?</span>}
      </div>
      <span className="text-caption font-semibold text-neutral-600">{label}</span>
      {status === 'earned' && (
        <span className="text-[10px] text-gold-600 font-bold uppercase tracking-wider">New!</span>
      )}
    </div>
  );
};

export default Badge;
