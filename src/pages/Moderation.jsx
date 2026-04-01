import { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Trash2, 
  CheckCircle2, 
  Eye, 
  AlertTriangle, 
  Gavel,
  ShieldCheck,
  Video,
  Info,
  ChevronRight
} from 'lucide-react';
import api from '../services/api';
import Button from '../components/common/Button';
import { useNavigate } from 'react-router-dom';

const Moderation = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchFlaggedVideos();
    }, []);

    const fetchFlaggedVideos = async () => {
        try {
            const res = await api.get('/videos?status=Flagged');
            setVideos(res.data.data);
        } catch (err) {
            console.error('Failed to fetch flagged videos', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, action) => {
        setActionLoading(id);
        try {
            if (action === 'delete') {
                await api.delete(`/videos/${id}`);
            } else if (action === 'approve') {
                await api.put(`/videos/${id}`, { status: 'Safe' });
            }
            fetchFlaggedVideos();
        } catch (err) {
            console.error(`Failed to ${action} video`, err);
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-8 lg:py-12 px-4 lg:px-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 lg:mb-16">
                <div className="flex items-center gap-4 lg:gap-8">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-red-600 rounded-2xl lg:rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-red-600/30 shrink-0">
                        <ShieldAlert size={32} className="lg:hidden" />
                        <ShieldAlert size={36} className="hidden lg:block" />
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-3xl lg:text-5xl font-black text-white tracking-tighter leading-none mb-1">Moderation</h1>
                        <p className="text-xs lg:text-lg text-gray-400 font-medium opacity-60">Security assets review gateway.</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-red-500/10 border border-red-500/20 px-4 py-3 lg:px-6 lg:py-4 rounded-2xl lg:rounded-3xl w-fit">
                    <AlertTriangle className="text-red-500 shrink-0" size={20} />
                    <div>
                        <p className="text-xs font-black text-white tracking-tight leading-none mb-1">{videos.length} Pending Actions</p>
                        <p className="text-[9px] font-bold text-red-500 uppercase tracking-widest leading-none">Security Protocol Required</p>
                    </div>
                </div>
            </header>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 lg:py-40 bg-neutral-900/30 rounded-[2rem] lg:rounded-[3rem] border border-white/5 space-y-6">
                    <Gavel size={48} className="text-gray-600 animate-bounce" />
                    <p className="text-[10px] lg:text-sm font-black text-gray-500 uppercase tracking-[0.2em] animate-pulse">Scanning Platform Assets...</p>
                </div>
            ) : videos.length === 0 ? (
                <div className="bg-neutral-900/30 border border-white/5 rounded-[2rem] lg:rounded-[3rem] p-12 lg:p-32 text-center backdrop-blur-2xl relative overflow-hidden group min-h-[400px] flex flex-col items-center justify-center">
                     <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                     
                     <div className="relative z-10 max-w-sm mx-auto">
                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8 border border-green-500/20 shadow-2xl shadow-green-500/5">
                            <ShieldCheck size={40} />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 tracking-tighter">All Clear!</h2>
                        <p className="text-sm lg:text-lg text-gray-400 font-medium opacity-70 leading-relaxed mb-8">
                            No videos are currently flagged for review. Your organization is compliant with current safety protocols.
                        </p>
                        <Button 
                            onClick={() => navigate('/library')}
                            variant="outline" 
                            className="bg-white/5 border-white/5 rounded-2xl px-8 py-4 font-black uppercase text-[10px] tracking-widest"
                        >
                            Return to Library
                        </Button>
                     </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {videos.map((video) => (
                        <div key={video._id} className="group flex flex-col bg-neutral-900/40 border border-white/5 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden transition-all hover:border-red-500/30 hover:bg-neutral-900/60 shadow-2xl">
                             <div className="relative aspect-video bg-neutral-800 flex items-center justify-center overflow-hidden">
                                 <Video size={32} className="text-white/10 group-hover:scale-110 transition-transform duration-500" />
                                 <div className="absolute top-4 left-4 px-3 py-1 bg-red-600 rounded-full flex items-center gap-1.5 shadow-lg">
                                    <AlertTriangle size={10} className="text-white" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Flagged</span>
                                 </div>
                                 <div className="absolute inset-x-0 bottom-0 p-4 lg:p-6 bg-gradient-to-t from-black to-transparent">
                                    <h3 className="text-base lg:text-lg font-black text-white truncate drop-shadow-lg">{video.title}</h3>
                                 </div>
                             </div>

                             <div className="p-6 lg:p-8 space-y-6 lg:space-y-8 flex-grow flex flex-col">
                                <div className="space-y-4 flex-grow">
                                     <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 shrink-0">
                                            <Info size={16} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-1">Details</p>
                                            <p className="text-xs font-black text-gray-400 truncate tracking-tight">{video.description || 'No description provided.'}</p>
                                        </div>
                                     </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 lg:gap-4 mt-auto">
                                    <button 
                                        onClick={() => handleAction(video._id, 'approve')}
                                        disabled={actionLoading === video._id}
                                        className="flex items-center justify-center gap-2 py-3 lg:py-4 bg-green-500/10 text-green-500 border border-green-500/10 rounded-xl lg:rounded-2xl transition-all font-black text-[9px] lg:text-[10px] uppercase tracking-widest hover:bg-green-500/20 disabled:opacity-30"
                                    >
                                        <CheckCircle2 size={14} className="hidden sm:block" />
                                        Approve
                                    </button>
                                    <button 
                                        onClick={() => handleAction(video._id, 'delete')}
                                        disabled={actionLoading === video._id}
                                        className="flex items-center justify-center gap-2 py-3 lg:py-4 bg-red-500 text-white rounded-xl lg:rounded-2xl transition-all font-black text-[9px] lg:text-[10px] uppercase tracking-widest hover:bg-red-600 shadow-xl shadow-red-500/20 disabled:opacity-30"
                                    >
                                        <Trash2 size={14} className="hidden sm:block" />
                                        Delete
                                    </button>
                                </div>

                                <button 
                                    onClick={() => navigate(`/watch/${video._id}`)}
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 text-gray-500 border border-white/5 rounded-xl lg:rounded-2xl transition-all font-black text-[9px] lg:text-[10px] uppercase tracking-widest hover:text-white"
                                >
                                    <Eye size={14} />
                                    Review Asset
                                </button>
                             </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Moderation;
