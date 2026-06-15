import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, User, Settings, Bell } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { label: 'Dashboard', path: '/' },
    { label: 'Log Hours', path: '/log' },
    { label: 'Achievements', path: '/achievements' },
    { label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="bg-white border-b border-primary-100 h-16 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link to="/" className="text-h3 text-primary-700 font-bold">HourHero</Link>
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`
                px-4 py-5 text-body-sm font-medium transition-all border-b-2
                ${location.pathname === item.path 
                  ? 'text-primary-500 border-primary-500' 
                  : 'text-neutral-500 border-transparent hover:text-primary-400'
                }
              `}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-neutral-500">
        <button className="p-2 hover:bg-neutral-50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-2 pl-2 border-l border-neutral-200">
          <div className="flex items-center gap-1 bg-gold-100 text-gold-600 px-2 py-1 rounded-pill">
            <Trophy size={14} />
            <span className="text-caption font-bold">2</span>
          </div>
          <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
            JS
          </div>
        </div>
        <button className="p-2 hover:bg-neutral-50 rounded-full transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
