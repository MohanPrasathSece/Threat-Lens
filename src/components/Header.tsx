import { useLocation } from 'react-router-dom';
import { Bell, UserCircle } from 'lucide-react';

import { useAppStore } from '../lib/store';

export function Header() {
  const location = useLocation();
  const user = useAppStore(state => state.user);
  
  if (location.pathname === '/') return null;

  // Simple title generator based on path
  const getTitle = () => {
    const path = location.pathname.split('/')[1];
    if (!path) return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="h-16 bg-cyber-card/50 backdrop-blur-3xl border-b border-cyber-border flex items-center justify-between px-6 shrink-0 sticky top-0 z-10 shadow-lg">
      <h1 className="text-xl font-bold tracking-wide">{getTitle()}</h1>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-cyber-muted hover:text-white transition-colors hover:bg-white/5 rounded-full">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyber-critical rounded-full border border-cyber-card shadow-[0_0_10px_rgba(255,0,60,0.8)]"></span>
        </button>
        
        <div className="flex items-center gap-2 pl-4 border-l border-white/10 cursor-pointer hover:bg-white/5 p-1.5 rounded-lg transition-colors">
          <UserCircle className="w-8 h-8 text-cyber-accent" />
          <div className="text-sm hidden md:block">
            <div className="font-medium text-white">{user?.full_name || 'Administrator'}</div>
            <div className="text-xs text-cyber-muted">{user?.role || 'Root Privileges'}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
