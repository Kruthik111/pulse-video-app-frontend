import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Library, 
  Upload, 
  History,
  ShieldCheck,
  LogOut,
  User as UserIcon,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['Viewer', 'Editor', 'Admin'] },
    { name: 'Library', path: '/library', icon: Library, roles: ['Viewer', 'Editor', 'Admin'] },
    { name: 'Upload', path: '/upload', icon: Upload, roles: ['Editor', 'Admin'] },
    { name: 'History', path: '/history', icon: History, roles: ['Viewer', 'Editor', 'Admin'] },
    { name: 'Moderation', path: '/moderation', icon: ShieldCheck, roles: ['Admin'] },
  ];

  const isActive = (path) => location.pathname === path;
  const filteredItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <aside className="hidden md:flex flex-col w-72 bg-neutral-950 border-r border-white/5 h-[calc(100vh-64px)] sticky top-16 transition-all duration-300 overflow-hidden">
      <div className="flex-1 py-8 px-6 space-y-2 overflow-y-auto custom-scrollbar">
        <div className="pb-6 mb-6 border-b border-white/5">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-4 opacity-50">Main Navigation</p>
        </div>
        
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                active 
                  ? 'bg-blue-600 shadow-lg shadow-blue-600/20 text-white translate-x-1' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <Icon 
                  size={20} 
                  className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110 group-hover:text-blue-500'}`}
                />
                <span className={`text-sm font-bold tracking-tight ${active ? 'text-white' : ''}`}>{item.name}</span>
              </div>
              {active && <ChevronRight size={14} className="opacity-50" />}
            </Link>
          );
        })}
      </div>

      <div className="p-6 border-t border-white/5 bg-neutral-900/20 backdrop-blur-md space-y-6">
        {/* User Profile Summary - Premium Card Style */}
        <div className="group relative bg-neutral-900 border border-white/5 rounded-3xl p-4 transition-all hover:border-blue-500/30 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center gap-4">
            <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-600/20">
                    <UserIcon size={20} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-neutral-900 rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-white truncate tracking-tight">{user?.name || 'User Account'}</p>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest bg-blue-500/10 px-1.5 py-0.5 rounded-md">
                    {user?.role}
                </span>
                <span className="text-[9px] font-bold text-gray-500 truncate opacity-50">
                    ID: {user?.tenantId?.slice(0, 8)}...
                </span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={logout}
          className="flex items-center justify-center gap-3 w-full py-4 bg-red-500/5 text-red-500 hover:bg-red-500/10 border border-red-500/10 rounded-2xl transition-all duration-300 font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-red-500/10 group"
        >
          <LogOut size={18} className="transition-transform group-hover:-translate-x-1" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
