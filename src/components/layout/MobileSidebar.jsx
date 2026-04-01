import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, LayoutDashboard, Library, Upload, User, LogOut, ShieldCheck, History } from 'lucide-react';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';

const MobileSidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  
  if (!isOpen) return null;

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['Viewer', 'Editor', 'Admin'] },
    { name: 'Library', path: '/library', icon: Library, roles: ['Viewer', 'Editor', 'Admin'] },
    { name: 'Upload', path: '/upload', icon: Upload, roles: ['Editor', 'Admin'] },
    { name: 'History', path: '/history', icon: History, roles: ['Viewer', 'Editor', 'Admin'] },
    { name: 'Moderation', path: '/moderation', icon: ShieldCheck, roles: ['Admin'] },
  ];

  const filteredItems = navItems.filter(item => !item.roles || (user && item.roles.includes(user.role)));

  return (
    <div className="fixed inset-0 z-[100] md:hidden">
      {/* Backdrop overlay */}
      <div 
        className={`absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      
      {/* Sidebar Content */}
      <div 
        className={`absolute right-0 top-0 h-full w-[310px] bg-neutral-950 border-l border-white/5 p-8 flex flex-col shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between mb-12">
          <Link to="/" className="text-2xl font-black tracking-tighter text-blue-500" onClick={onClose}>
            PULSE
          </Link>
          <button 
            onClick={onClose}
            className="p-3 text-white bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all shadow-xl active:scale-95"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-grow space-y-3">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link 
                key={item.name}
                to={item.path} 
                onClick={onClose}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold tracking-tight ${
                  active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={22} className={active ? 'text-white' : 'text-blue-500/50'} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8 border-t border-white/5 space-y-6">
          {user ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-5 bg-neutral-900 border border-white/5 rounded-[2rem] shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-2xl shadow-blue-600/30">
                  <User size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-lg font-black text-white truncate tracking-tight leading-none mb-2">{user.name}</p>
                  <span className="inline-block text-[10px] font-black text-blue-400 uppercase tracking-widest bg-blue-400/10 px-2 py-1 rounded-lg">
                    {user.role}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="flex items-center justify-center gap-3 w-full py-4.5 bg-red-500/10 text-red-500 border border-red-500/10 rounded-2xl transition-all font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-red-500/5"
              >
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <Link to="/login" onClick={onClose}>
                <Button variant="secondary" className="w-full justify-center gap-3 rounded-2xl py-4 font-bold">
                  <User size={20} />
                  Log in
                </Button>
              </Link>
              <Link to="/register" onClick={onClose}>
                <Button variant="primary" className="w-full justify-center rounded-2xl py-4 font-bold shadow-xl shadow-blue-600/20">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
          
          <div className="px-5 pt-4 text-[9px] text-gray-700 text-center uppercase tracking-[0.3em] font-black opacity-30">
            Pulse Application Platform v1.0
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileSidebar;
