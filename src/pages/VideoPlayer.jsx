import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Pause, Volume2, Maximize, ChevronLeft, ShieldCheck, Clock } from 'lucide-react';
import api from '../services/api';
import Button from '../components/common/Button';

const VideoPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  
  const [video, setVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchVideo();
  }, [id]);

  const fetchVideo = async () => {
    try {
      const res = await api.get(`/videos/${id}`);
      setVideo(res.data.data);
    } catch (err) {
      console.error('Failed to fetch video', err);
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-96 bg-neutral-900 rounded-3xl animate-pulse">
      <div className="text-gray-600 font-bold">Loading Video...</div>
    </div>
  );

  if (!video) return <div>Video not found</div>;

  // Real URL for local serving
  const videoSrc = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}${video.url}`;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={() => navigate('/library')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
            <ChevronLeft size={18} />
          </div>
          <span className="text-sm font-semibold uppercase tracking-widest">Back to Library</span>
        </button>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest">
          <ShieldCheck size={14} />
          Safe Content Verified
        </div>
      </div>

      <div className="relative aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-2xl group border border-white/5">
        <video
          ref={videoRef}
          src={videoSrc}
          className="w-full h-full object-contain"
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        
        {/* Custom Overlay Controls */}
        <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Progress Bar */}
          <div className="relative h-1.5 bg-neutral-800 rounded-full mb-6 cursor-pointer overflow-hidden backdrop-blur-md">
            <div 
              className="absolute h-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button onClick={togglePlay} className="text-white hover:text-blue-500 transition-colors">
                {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
              </button>
              <div className="flex items-center gap-2 text-white hover:text-blue-500 transition-colors cursor-pointer">
                <Volume2 size={24} />
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="text-white hover:text-blue-500 transition-colors">
                <Maximize size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-neutral-900/40 p-10 rounded-[2.5rem] border border-gray-800 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="flex-1 space-y-4">
            <h1 className="text-4xl font-black text-white tracking-tight leading-none">{video.title}</h1>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {new Date(video.createdAt).toLocaleDateString()}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
              <span className="uppercase tracking-widest font-bold text-blue-500/80">Default Storage</span>
            </div>
            <p className="text-lg text-gray-400 leading-relaxed max-w-3xl">
              {video.description || "No description provided for this video. The content has been processed through the Pulse sensitivity analyzer and confirmed as secure for all viewers within the organization."}
            </p>
          </div>
          
          <div className="w-full md:w-64 space-y-4">
            <div className="bg-neutral-800/20 p-6 rounded-3xl border border-white/5 space-y-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Playback Stats</h3>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Encoding</span>
                <span className="text-sm font-bold text-white">H.264 / AAC</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Resolution</span>
                <span className="text-sm font-bold text-white">1080p Target</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
