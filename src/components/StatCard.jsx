import React from 'react';
import { Card } from './index';

const StatCard = ({ 
  icon: Icon, 
  value, 
  label, 
  trend, 
  trendValue, 
  className = '' 
}) => {
  return (
    <Card className={className} elevated>
      <div className="flex flex-col">
        <div className="p-2 w-fit bg-primary-50 text-primary-500 rounded-lg mb-4">
          {Icon && <Icon size={24} />}
        </div>
        <div className="text-stat text-primary-600 mb-1">{value}</div>
        <div className="text-body-sm text-neutral-500 mb-2">{label}</div>
        {trend && (
          <div className={`text-caption font-medium flex items-center gap-1 ${trend === 'up' ? 'text-success' : 'text-neutral-400'}`}>
            {trend === 'up' && <span>↑</span>}
            {trendValue}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
