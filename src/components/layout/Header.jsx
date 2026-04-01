import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, LogOut, User as UserIcon, Bell } from 'lucide-react';
import MobileSidebar from './MobileSidebar';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <>
      <header className="sticky top-0 z-[60] w-full border-b border-white/5 bg-neutral-950/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link to="/" className="text-2xl font-black tracking-tighter text-blue-500 hover:scale-105 transition-transform flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                </svg>
              </div>
              PULSE
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Home</Link>
              <Link to="/library" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Library</Link>
              {(user?.role === 'Editor' || user?.role === 'Admin') && (
                <Link to="/upload" className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Deploy</Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
               <div className="flex items-center gap-4">
                  {/* Action Icons */}
                  <div className="hidden sm:flex items-center gap-2 px-3 border-r border-white/10 mr-2">
                     <button className="p-2 text-gray-500 hover:text-white transition-colors">
                        <Bell size={18} />
                     </button>
                  </div>

                  {/* Profile Section */}
                  <div className="flex items-center gap-3 bg-white/5 border border-white/5 pl-4 pr-1.5 py-1.5 rounded-full hover:border-white/10 transition-all group">
                    <div className="flex flex-col items-end min-w-[70px]">
                      <span className="text-xs font-black text-white leading-tight tracking-tight truncate max-w-[120px]">{user.name}</span>
                      <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest leading-none mt-0.5 opacity-80">{user.role}</span>
                    </div>
                    
                    <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-600/20 group-hover:scale-105 transition-transform">
                      <UserIcon size={16} />
                    </div>

                    <button 
                      onClick={logout}
                      className="w-9 h-9 flex items-center justify-center bg-white/10 text-gray-300 hover:bg-red-500/20 hover:text-red-500 rounded-full transition-all border border-white/5 group-hover:border-red-500/20"
                      title="Sign Out"
                    >
                      <LogOut size={16} />
                    </button>
                  </div>
               </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <button className="px-5 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-white transition-colors">Login</button>
                </Link>
                <Link to="/register">
                  <button className="px-6 py-2.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-95">Get Started</button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-3 text-white bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all shadow-xl"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Navigation */}
      <MobileSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
    </>
  );
};

export default Header;
