import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';

const ActivityItem = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  hours, 
  status, 
  date, 
  relativeDate 
}) => {
  return (
    <div className="flex items-start gap-4 py-4 first:pt-0 last:pb-0 border-b border-neutral-100 last:border-0">
      <div className="p-2 bg-neutral-50 rounded-lg text-neutral-600">
        {Icon ? <Icon size={20} /> : <div className="w-5 h-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-body font-semibold text-neutral-800 truncate">{title}</h4>
        <p className="text-body-sm text-neutral-500 truncate">{subtitle}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-caption font-bold text-primary-600">{hours} hours</span>
          <span className="text-neutral-300">•</span>
          <div className={`flex items-center gap-1 text-caption ${status === 'Verified' ? 'text-success' : 'text-warning'}`}>
            {status === 'Verified' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
            {status}
          </div>
        </div>
      </div>
      <div className="text-right flex flex-col items-end">
        <span className="text-caption text-neutral-500">{date}</span>
        <span className="text-[10px] text-neutral-400">{relativeDate}</span>
      </div>
    </div>
  );
};

export default ActivityItem;
