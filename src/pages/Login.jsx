import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import { Lock, Mail, Play, ChevronRight, Activity } from 'lucide-react';

const Login = () => {
    const { login, error, setError } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            console.error('Login failed', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const onChange = (e, setter) => {
        setter(e.target.value);
        if (error) setError(null);
    };

    return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Dynamic Background Effects */}
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] animate-pulse pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />
            
            <div className="w-full max-w-[480px] z-10 transition-all duration-500">
                <div className="bg-neutral-900/40 backdrop-blur-[40px] border border-white/10 rounded-[3rem] p-8 lg:p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] relative overflow-hidden group">
                    {/* Interior Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    
                    <div className="relative text-center mb-12">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-[2rem] mb-8 shadow-2xl shadow-blue-600/40 animate-float transition-transform hover:scale-110">
                             <Play size={32} fill="white" className="text-white ml-1" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter mb-3">Enterprise Access</h1>
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest opacity-60">Authorize your Pulse session</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 relative">
                        <div className="space-y-4">
                            <div className="space-y-1.5 px-1">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Secure Email</label>
                                <div className="relative">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => onChange(e, setEmail)}
                                        required
                                        className="w-full bg-neutral-950 border border-white/5 rounded-2xl pl-14 pr-6 py-6 text-sm font-bold text-white placeholder-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/40 transition-all shadow-inner"
                                        placeholder="admin@pulse.io"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5 px-1">
                                <div className="flex justify-between items-center px-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Encryption Key</label>
                                    <a href="#" className="text-[9px] font-black text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-colors">Recover?</a>
                                </div>
                                <div className="relative">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => onChange(e, setPassword)}
                                        required
                                        className="w-full bg-neutral-950 border border-white/5 rounded-2xl pl-14 pr-6 py-6 text-sm font-bold text-white placeholder-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/40 transition-all shadow-inner"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-500/5 border border-red-500/20 text-red-500 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest text-center shadow-xl shadow-red-500/5 flex items-center justify-center gap-3">
                                <Activity size={14} className="animate-pulse" />
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full py-5 rounded-[1.5rem] font-black uppercase text-xs tracking-[0.3em] shadow-2xl shadow-blue-600/30 transform active:scale-95 transition-all flex items-center justify-center gap-3 group/btn"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <div className="flex items-center gap-3">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Syncing...
                                </div>
                            ) : (
                                <>
                                    Establish Link
                                    <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-white/5 text-center">
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">
                            No credentials?{' '}
                            <Link to="/register" className="text-blue-500 hover:text-white transition-colors">
                                Apply for clearance
                            </Link>
                        </p>
                    </div>

                    {/* Dev Toolbox */}
                    <div className="mt-8 bg-neutral-950/60 p-5 rounded-3xl border border-white/5 shadow-2xl">
                        <p className="text-[9px] font-black text-gray-700 uppercase tracking-[0.3em] mb-4 text-center">Security Sandbox Gateways</p>
                        <div className="space-y-2">
                             {[
                                { role: 'Viewer', email: 'viewer@pulse.com', pass: '123456' },
                                { role: 'Editor', email: 'editor@pulse.com', pass: '123456' },
                                { role: 'Admin', email: 'admin@pulse.com', pass: '123456' }
                             ].map((cred, idx) => (
                                <div key={idx} className="flex justify-between items-center bg-white/5 p-2.5 rounded-xl border border-white/5 group/cred hover:bg-white/10 transition-colors gap-2">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter shrink-0">{cred.role}</span>
                                    <div className="flex items-center gap-3 min-w-0">
                                        <code className="text-[10px] font-bold text-blue-500 truncate opacity-70 group-hover/cred:opacity-100">{cred.email}</code>
                                        <span className="text-[10px] text-gray-700 font-bold">:</span>
                                        <code className="text-[10px] font-bold text-blue-400 opacity-60 group-hover/cred:opacity-100">{cred.pass}</code>
                                    </div>
                                </div>
                             ))}
                        </div>
                    </div>
                </div>
            </div>
            
            {/* System Status Footer */}
            <div className="absolute bottom-8 left-12 hidden lg:flex items-center gap-4 opacity-30">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                <span className="text-[9px] font-black text-gray-600 uppercase tracking-[0.4em]">Pulse Auth Gateway v2.4 Active</span>
            </div>
        </div>
    );
};

export default Login;
