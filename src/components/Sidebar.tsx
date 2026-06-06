import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../lib/store';
import { 
  LayoutDashboard, 
  Search, 
  Wrench, 
  MessageSquare, 
  Settings, 
  ShieldAlert, 
  Menu
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Vulnerabilities', path: '/explorer', icon: Search },
  { name: 'Remediation', path: '/remediation', icon: Wrench },
  { name: 'AI Assistant', path: '/chat', icon: MessageSquare },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppStore();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-500 h-screen bg-black border-r border-white/10 flex flex-col shrink-0`}>
      <div className="h-20 flex items-center justify-between px-6 border-b border-white/10 shrink-0">
        {sidebarOpen && (
          <div className="flex items-center gap-3 font-bold text-lg tracking-tighter uppercase text-white/90">
            <ShieldAlert className="text-white w-5 h-5" />
            ThreatLens
          </div>
        )}
        <button onClick={toggleSidebar} className="p-1 hover:bg-white/5 rounded text-white/50 hover:text-white transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 transition-all ${
                isActive 
                  ? 'text-white border-l-2 border-white bg-white/[0.02]' 
                  : 'text-white/40 hover:text-white hover:bg-white/[0.02] border-l-2 border-transparent'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {sidebarOpen && <span className="font-semibold text-xs tracking-widest uppercase whitespace-nowrap">{item.name}</span>}
            </Link>
          );
        })}
      </nav>
      
      {sidebarOpen && (
        <div className="p-6 border-t border-white/10 text-[10px] uppercase tracking-widest font-bold text-white/30 text-center shrink-0">
          v0.1.0 // ENTERPRISE
        </div>
      )}
    </aside>
  );
}
