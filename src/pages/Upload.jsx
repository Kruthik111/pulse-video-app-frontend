import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileVideo, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Button from '../components/common/Button';

const Upload = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [status, setStatus] = useState('idle'); // idle, uploading, processing, completed, error
  const [error, setError] = useState(null);
  const [currentVideoId, setCurrentVideoId] = useState(null);
  
  const socketRef = useRef(null);
  const videoIdRef = useRef(null);

  useEffect(() => {
    // Initialize Socket.io only once
    const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
    const socket = io(socketUrl, {
      auth: { token: localStorage.getItem('token') }
    });
    
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected');
      if (user?.tenantId) {
        socket.emit('join_tenant', user.tenantId);
      }
    });

    socket.on('video_processing_progress', (data) => {
      console.log('Processing progress:', data);
      if (data.videoId === videoIdRef.current) {
        setProcessingProgress(data.progress);
        setStatus('processing');
      }
    });

    socket.on('video_processing_complete', (data) => {
      console.log('Processing complete:', data);
      if (data.videoId === videoIdRef.current) {
        setProcessingProgress(100);
        setStatus('completed');
        setTimeout(() => navigate('/library'), 3000);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [user, navigate]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size exceeds 5MB limit');
      return;
    }

    setFile(selectedFile);
    setTitle(selectedFile.name.split('.')[0]);
    setError(null);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    setStatus('uploading');
    setError(null);
    setUploadProgress(0);
    setProcessingProgress(0);

    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', title);
    formData.append('description', description);

    try {
      const res = await api.post('/videos/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(progress);
        },
      });

      const newVideoId = res.data.data._id;
      setCurrentVideoId(newVideoId);
      videoIdRef.current = newVideoId;
      setStatus('processing');
    } catch (err) {
      console.error('Upload Error:', err);
      setError(err.response?.data?.message || 'Upload failed. You might have reached the 3-video limit.');
      setStatus('error');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="bg-neutral-900/40 border border-white/5 rounded-[3rem] p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
        {/* Glow Effect */}
        <div className={`absolute top-0 right-0 w-64 h-64 blur-[100px] transition-all duration-1000 ${status === 'uploading' ? 'bg-blue-600/20' : status === 'processing' ? 'bg-purple-600/20' : 'bg-transparent'}`} />
        
        <header className="text-center mb-12 relative">
          <h1 className="text-4xl font-black text-white mb-3 tracking-tighter leading-tight">Secure Upload</h1>
          <p className="text-gray-400 font-medium opacity-60">Deploy your content to Pulse decentralized infrastructure.</p>
        </header>

        {status === 'idle' || status === 'error' ? (
          <form onSubmit={handleUpload} className="space-y-8 relative">
            <div className={`group relative border-2 border-dashed rounded-[2.5rem] p-16 text-center transition-all duration-500 ${file ? 'border-blue-500/50 bg-blue-500/10' : 'border-white/10 hover:border-white/20 bg-neutral-900/60'}`}>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {!file ? (
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto text-white shadow-2xl shadow-blue-600/30 group-hover:scale-110 transition-transform duration-500">
                    <UploadIcon size={32} />
                  </div>
                  <div>
                    <p className="text-xl font-black text-white tracking-tight">Drop your video here</p>
                    <p className="text-sm text-gray-500 mt-2 font-medium">MP4, MOV or AVI up to 5MB</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500 shadow-xl">
                    <FileVideo size={28} />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-black text-white truncate max-w-xs">{file.name}</p>
                    <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mt-1">Ready for deployment</p>
                  </div>
                  <button 
                    type="button" 
                    onClick={(e) => { e.preventDefault(); setFile(null); }}
                    className="mt-2 px-4 py-2 bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-500 rounded-xl transition-all font-bold text-[10px] uppercase tracking-widest border border-white/5"
                  >
                    Clear Selection
                  </button>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Video Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all font-bold"
                  placeholder="The Masterpiece"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all font-bold"
                  placeholder="Organizational assets..."
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-4 bg-red-500/10 border border-red-500/20 text-red-500 p-5 rounded-2xl text-sm font-bold shadow-xl shadow-red-500/5">
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full py-5 rounded-[1.5rem] font-black uppercase text-xs tracking-[0.3em] shadow-2xl shadow-blue-600/30 transform active:scale-95 transition-all"
              disabled={!file || isUploading}
            >
              Initialize Deployment
            </Button>
          </form>
        ) : (
          <div className="space-y-12 py-10 relative">
            <div className="space-y-8">
              <div className="flex justify-between items-center px-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-3xl font-black text-white tracking-tighter">
                        {status === 'uploading' ? 'Deploying...' : 
                        status === 'processing' ? 'Analyzing Assets' : 
                        'Success!'}
                    </h3>
                    {status === 'processing' && <Loader2 size={24} className="text-purple-500 animate-spin" />}
                  </div>
                  <p className="text-sm text-gray-500 font-bold opacity-70 tracking-tight">{file?.name}</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className={`text-5xl font-black italic tracking-tighter ${status === 'uploading' ? 'text-blue-500' : 'text-purple-500'}`}>
                        {status === 'uploading' ? `${uploadProgress}%` : `${processingProgress}%`}
                    </span>
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest mt-1">Progress</span>
                </div>
              </div>
              
              <div className="h-4 bg-neutral-900 rounded-full overflow-hidden border border-white/5 p-1 shadow-inner">
                <div 
                  className={`h-full rounded-full transition-all duration-700 ease-out ${status === 'uploading' ? 'bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'bg-purple-600 shadow-[0_0_20px_rgba(147,51,234,0.4)]'}`}
                  style={{ width: `${status === 'uploading' ? uploadProgress : processingProgress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-6 rounded-[2rem] border transition-all duration-1000 flex flex-col justify-between h-40 ${status === 'uploading' ? 'bg-blue-500/10 border-blue-500/30 shadow-xl shadow-blue-600/5' : 'bg-neutral-900 border-white/5 opacity-40'}`}>
                <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${uploadProgress === 100 ? 'bg-green-500 text-white' : 'bg-blue-600 text-white shadow-xl shadow-blue-500/30'}`}>
                        {uploadProgress === 100 ? <CheckCircle size={24} /> : <UploadIcon size={24} />}
                    </div>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Phase 01</span>
                </div>
                <div>
                    <h4 className="font-black text-white text-base tracking-tight mb-1">Encrypted Transmission</h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Secure File Transfer</p>
                </div>
              </div>

              <div className={`p-6 rounded-[2rem] border transition-all duration-1000 flex flex-col justify-between h-40 ${status === 'processing' ? 'bg-purple-500/10 border-purple-500/30 shadow-xl shadow-purple-600/5' : 'bg-neutral-900 border-white/5 opacity-40 shadow-none'}`}>
                 <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${processingProgress === 100 ? 'bg-green-500 text-white' : 'bg-purple-600 text-white shadow-xl shadow-purple-500/30'}`}>
                        {processingProgress === 100 ? <CheckCircle size={24} /> : <Activity size={24} />}
                    </div>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Phase 02</span>
                </div>
                <div>
                    <h4 className="font-black text-white text-base tracking-tight mb-1">AI Safety Analysis</h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Content Sensitivity Scan</p>
                </div>
              </div>
            </div>

            {status === 'completed' && (
                <div className="text-center pt-4 animate-bounce">
                    <p className="text-sm font-black text-green-500 uppercase tracking-[0.3em] drop-shadow-lg">Deployment Successful. Redirecting Library...</p>
                </div>
            )}
          </div>
        )}
      </div>
      
      {/* Footer Info */}
      <div className="mt-8 px-8 flex justify-between items-center opacity-40">
         <div className="flex items-center gap-2">
            <Loader2 size={12} className="text-gray-600" />
            <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Secure Handshake: SSL-256</span>
         </div>
         <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Gateway: US-EAST-1</span>
      </div>
    </div>
  );
};

// Activity icon since I forgot check earlier
const Activity = ({ size, className }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
);

export default Upload;
