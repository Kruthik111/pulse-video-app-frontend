import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import api from '../services/api';
import { 
  Activity, 
  ShieldCheck, 
  AlertTriangle, 
  HardDrive,
  ArrowUpRight,
  PlayCircle
} from 'lucide-react';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/videos/stats');
      setStats(res.data.data);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { 
      label: 'Security Status', 
      value: stats?.safeVideos || 0, 
      sub: 'Safe Videos', 
      icon: ShieldCheck, 
      color: 'text-green-500', 
      bg: 'bg-green-500/10' 
    },
    { 
      label: 'Attention Needed', 
      value: stats?.flaggedVideos || 0, 
      sub: 'Flagged Content', 
      icon: AlertTriangle, 
      color: 'text-red-500', 
      bg: 'bg-red-500/10' 
    },
    { 
      label: 'Processing', 
      value: stats?.processingVideos || 0, 
      sub: 'In Pipeline', 
      icon: Activity, 
      color: 'text-blue-500', 
      bg: 'bg-blue-500/10' 
    },
    { 
      label: 'Storage Used', 
      value: `${stats?.totalVideos || 0}/3`, 
      sub: 'Video Slots', 
      icon: HardDrive, 
      color: 'text-purple-500', 
      bg: 'bg-purple-500/10' 
    },
  ];

  return (
    <div className="space-y-16 py-10 px-4 max-w-7xl mx-auto">
      <section className="flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-500 text-xs font-black uppercase tracking-[0.2em] mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Next-Gen Infrastructure
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9] max-w-4xl">
          Secure. Fast. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">Intelligent</span>.
        </h1>
        
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium opacity-80">
          Pulse provides institutional-grade video hosting with automated sensitivity analysis and sub-50ms range-request streaming.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          <Button 
            onClick={() => navigate('/library')}
            variant="primary" 
            className="px-10 py-5 text-base rounded-2xl shadow-2xl shadow-blue-600/30 font-black uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 active:scale-95"
          >
            Launch Library
            <ArrowUpRight size={20} />
          </Button>
          <Button 
            onClick={() => navigate('/upload')}
            variant="outline" 
            className="px-10 py-5 text-base rounded-2xl border-white/10 hover:bg-white/5 font-black uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 active:scale-95"
          >
            <PlayCircle size={20} />
            Try Uploading
          </Button>
        </div>
      </section>

      {/* Dynamic Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="group relative bg-neutral-900/30 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-xl transition-all hover:border-white/10 overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 ${stat.bg} blur-[60px] translate-x-16 -translate-y-16 group-hover:opacity-100 opacity-40 transition-opacity`} />
                
                <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-xl`}>
                    <Icon size={28} />
                </div>
                
                <div className="relative">
                    <p className="text-4xl font-black text-white mb-2 tracking-tight">
                        {loading ? '...' : stat.value}
                    </p>
                    <p className="text-xs font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
                    <p className="text-[10px] font-bold text-gray-600 mt-1">{stat.sub}</p>
                </div>
            </div>
          );
        })}
      </div>

      {/* System Status Banner */}
      <div className="p-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-blue-900/20">
         <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 text-white">
            <h3 className="text-2xl font-black tracking-tight">Ready to boost your workflow?</h3>
            <p className="text-blue-100 font-medium opacity-80 max-w-md">Experience local-first performance with institutional control and security across all your video assets.</p>
         </div>
         <Button 
            variant="secondary" 
            className="px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest bg-white text-blue-600 hover:bg-blue-50"
         >
            Full documentation
         </Button>
      </div>
    </div>
  );
};

export default Home;
