import { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  Upload, 
  Trash2, 
  RefreshCcw, 
  User, 
  Clock,
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';
import api from '../services/api';
import { formatDistanceToNow } from 'date-fns';

const History = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/videos/logs');
      setLogs(res.data.data);
    } catch (err) {
      console.error('Failed to fetch logs', err);
    } finally {
      setLoading(false);
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'Upload': return <Upload size={16} className="text-green-500" />;
      case 'Delete': return <Trash2 size={16} className="text-red-500" />;
      case 'Status Change': return <RefreshCcw size={16} className="text-blue-500" />;
      default: return <RefreshCcw size={16} className="text-gray-500" />;
    }
  };

  const getActionBg = (action) => {
    switch (action) {
      case 'Upload': return 'bg-green-500/10 border-green-500/20';
      case 'Delete': return 'bg-red-500/10 border-red-500/20';
      case 'Status Change': return 'bg-blue-500/10 border-blue-500/20';
      default: return 'bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-blue-600/30">
            <HistoryIcon size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter">Activity Logs</h1>
            <p className="text-gray-400 font-medium opacity-70">Track every video lifecycle event in your organization.</p>
          </div>
        </div>

        {/* Quick Filter Bar */}
        <div className="flex items-center gap-3 bg-neutral-900/50 p-2 rounded-2xl border border-white/5 backdrop-blur-md">
            <div className="flex items-center gap-2 bg-neutral-800/50 px-4 py-2 rounded-xl border border-white/5">
                <Search size={16} className="text-gray-500" />
                <input 
                    type="text" 
                    placeholder="Search logs..." 
                    className="bg-transparent border-none text-xs font-bold text-white placeholder-gray-600 focus:outline-none w-32"
                />
            </div>
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Filter size={18} />
            </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-black text-gray-500 uppercase tracking-widest animate-pulse">Loading Activity...</p>
        </div>
      ) : logs.length === 0 ? (
        <div className="bg-neutral-900/30 border border-white/5 rounded-[2.5rem] p-24 text-center backdrop-blur-xl">
             <div className="w-20 h-20 bg-gray-600/10 rounded-full flex items-center justify-center text-gray-600 mx-auto mb-8 border border-gray-600/20">
                <HistoryIcon size={40} />
             </div>
             <h2 className="text-2xl font-black text-white mb-4 tracking-tighter">No Activity Found</h2>
             <p className="text-gray-500 font-medium max-w-sm mx-auto opacity-70 leading-relaxed">
                Activity logs will appear here once videos are uploaded, edited, or deleted.
             </p>
        </div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log._id} className="group relative bg-neutral-900/30 border border-white/5 p-6 rounded-[2rem] transition-all hover:bg-neutral-900/50 hover:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden">
               {/* Border Highlight */}
               <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
               
               <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${getActionBg(log.action)} shadow-xl`}>
                        {getActionIcon(log.action)}
                    </div>
                    
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <h3 className="text-base font-black text-white tracking-tight leading-none">{log.action}</h3>
                            <span className="text-[10px] text-gray-600 mx-1">•</span>
                            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">{log.videoTitle}</span>
                        </div>
                        <p className="text-sm text-gray-400 font-medium opacity-60 leading-relaxed max-w-md">
                            {log.details || 'No additional details provided.'}
                        </p>
                    </div>
               </div>

               <div className="flex items-center gap-8 md:text-right">
                    <div className="flex flex-col items-end gap-1.5 min-w-[140px]">
                        <div className="flex items-center gap-2 text-xs font-black text-gray-300">
                            <User size={12} className="text-blue-500" />
                            {log.userName}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                            <Clock size={10} />
                            {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
                        </div>
                    </div>
                    
                    <button className="p-3 bg-white/5 rounded-xl text-gray-500 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 hidden md:block">
                        <ExternalLink size={16} />
                    </button>
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Persistence Note */}
      <div className="mt-12 text-center">
         <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.2em] opacity-40">Records are kept for 90 days following security policy 104-B</p>
      </div>
    </div>
  );
};

export default History;
