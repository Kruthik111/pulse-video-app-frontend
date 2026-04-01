import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Trash2, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Search, 
  Plus,
  Video as VideoIcon,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Button from '../components/common/Button';

const Library = () => {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchVideos();
  }, [filter]);

  const fetchVideos = async () => {
    try {
      const query = filter !== 'All' ? `?status=${filter}` : '';
      const res = await api.get(`/videos${query}`);
      setVideos(res.data.data);
    } catch (err) {
      console.error('Failed to fetch videos', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanent Deletion: Are you sure you want to remove this asset?')) return;
    try {
      await api.delete(`/videos/${id}`);
      setVideos(videos.filter(v => v._id !== id));
    } catch (err) {
      alert('Security Protocol: Failed to delete video');
    }
  };

  const filteredVideos = videos.filter(v => 
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  const StatusBadge = ({ status }) => {
    const styles = {
      Processing: 'bg-purple-500/10 text-purple-500 border-purple-500/10',
      Safe: 'bg-green-500/10 text-green-500 border-green-500/10',
      Flagged: 'bg-red-500/10 text-red-500 border-red-500/10'
    };
    
    const icons = {
      Processing: <Clock size={10} />,
      Safe: <ShieldCheck size={10} />,
      Flagged: <AlertTriangle size={10} />
    };

    return (
      <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${styles[status]}`}>
        {icons[status]}
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-12 py-8 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
           <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-600/20">
                <VideoIcon size={20} />
              </div>
              <h1 className="text-4xl font-black text-white tracking-tighter">Media Library</h1>
           </div>
          <p className="text-gray-400 font-medium opacity-60">Organizational video assets and compliance status.</p>
        </div>
        
        {(user?.role === 'Admin' || user?.role === 'Editor') && (
          <Link to="/upload">
            <Button variant="primary" className="gap-3 rounded-2xl py-4 font-black uppercase text-xs tracking-widest shadow-2xl shadow-blue-600/30 group">
              <Plus size={18} className="group-hover:rotate-90 transition-transform" />
              Upload Asset
            </Button>
          </Link>
        )}
      </div>

      {/* Filters & Search - Premium Look */}
      <div className="flex flex-col md:flex-row gap-6 p-4 bg-neutral-900/40 border border-white/5 rounded-[2rem] backdrop-blur-xl">
        <div className="relative flex-1">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
          <input 
            type="text"
            placeholder="Search organizational storage..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-950 border border-white/5 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold text-white placeholder-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/30 transition-all"
          />
        </div>
        <div className="flex bg-neutral-950 p-1.5 rounded-2xl border border-white/5 shrink-0 overflow-x-auto">
          {['All', 'Processing', 'Safe', 'Flagged'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === f ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-gray-400 hover:text-white'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="aspect-video bg-neutral-900/30 rounded-[2.5rem] animate-pulse border border-white/5" />
          ))}
        </div>
      ) : filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <div key={video._id} className="group flex flex-col bg-neutral-900/40 rounded-[2.5rem] border border-white/5 overflow-hidden transition-all hover:border-blue-500/30 hover:bg-neutral-900/60 shadow-2xl">
              <div className="relative aspect-video bg-neutral-800 flex items-center justify-center overflow-hidden">
                <VideoIcon className="text-white/5 drop-shadow-2xl" size={64} />
                
                {video.status === 'Safe' && (
                  <Link 
                    to={`/watch/${video._id}`}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 bg-black/20 backdrop-blur-[2px]"
                  >
                    <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl transform scale-75 group-hover:scale-100 transition-all duration-500 rotate-12 group-hover:rotate-0">
                      <Play size={28} fill="currentColor" />
                    </div>
                  </Link>
                )}
                
                <div className="absolute top-5 left-5 z-20">
                    <StatusBadge status={video.status} />
                </div>
              </div>

              <div className="p-7 space-y-6 flex-grow flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-black text-white truncate max-w-[200px] group-hover:text-blue-500 transition-colors tracking-tight">{video.title}</h3>
                    <div className="flex items-center gap-2 mt-2 opacity-40">
                         <Clock size={12} className="text-gray-400" />
                         <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{new Date(video.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  {(user?.role === 'Admin' || user?.role === 'Editor') && (
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        handleDelete(video._id);
                      }}
                      className="px-3 py-2 flex items-center gap-2 text-gray-400 hover:text-red-500 transition-all bg-white/5 hover:bg-red-500/10 rounded-xl border border-white/5 hover:border-red-500/20 shadow-xl"
                      title="Delete Asset"
                    >
                      <Trash2 size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Delete</span>
                    </button>
                  )}
                </div>
                
                <p className="text-xs font-bold text-gray-500 line-clamp-2 max-w-[240px] opacity-70 italic">
                    {video.description || "No description provided for this organizational asset."}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[9px] font-black text-gray-700 uppercase tracking-[0.2em]">{video._id.slice(0, 8)}...</span>
                    {video.status === 'Safe' ? (
                       <Link to={`/watch/${video._id}`} className="text-blue-500 hover:text-white transition-colors flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest group/link">
                          View Details
                          <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                       </Link>
                    ) : (
                       <span className="text-gray-700 text-[10px] font-black uppercase tracking-widest italic opacity-50">Review Locked</span>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-neutral-950/40 border border-dashed border-white/10 rounded-[3rem] backdrop-blur-md">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-600/10 rounded-[2rem] text-blue-500 mb-8 border border-blue-600/20 shadow-2xl">
            <VideoIcon size={40} />
          </div>
          <h3 className="text-3xl font-black text-white tracking-tighter mb-4">Organizational Archive Empty</h3>
          <p className="text-sm text-gray-500 font-medium max-w-sm mx-auto leading-relaxed opacity-70">
            No secure assets currently stored in your tenant archive. Deploy your first video to begin tracking.
          </p>
        </div>
      )}
    </div>
  );
};

export default Library;
