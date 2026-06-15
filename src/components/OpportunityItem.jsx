import React from 'react';
import { Button } from './index';

const OpportunityItem = ({ 
  icon: Icon, 
  title, 
  time, 
  spots, 
  onSignUp 
}) => {
  return (
    <div className="flex flex-col p-4 bg-white border border-primary-100 rounded-card shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-normal">
      <div className="text-2xl mb-3">
        {Icon ? <Icon size={24} className="text-primary-500" /> : '📍'}
      </div>
      <h4 className="text-body font-bold text-neutral-800 mb-1">{title}</h4>
      <p className="text-caption text-neutral-500 mb-2">{time}</p>
      <div className="text-caption text-error font-medium mb-4">{spots} spots left</div>
      <Button variant="primary" size="sm" onClick={onSignUp}>Sign Up</Button>
    </div>
  );
};

export default OpportunityItem;
