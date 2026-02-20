import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Lock, Mail, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-background">
            {/* Ambient background mesh */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-[120px]" />
            </div>

            <button
                onClick={() => navigate('/')}
                className="absolute top-10 left-10 flex items-center gap-2 text-[10px] font-mono text-white/40 hover:text-white transition-all uppercase tracking-widest group"
            >
                <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Return to Surface
            </button>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 w-full max-w-md relative z-10 border-white/5"
            >
                <div className="absolute top-0 right-0 p-6 font-mono text-[8px] text-white/10 tracking-[0.5em]">AUTH_NODE // 0xAF</div>

                <div className="flex flex-col items-center mb-12">
                    <div className="p-6 bg-primary/10 rounded-3xl mb-6 border border-primary/20 shadow-[0_0_30px_rgba(56,189,248,0.1)]">
                        <Brain size={48} className="text-primary" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter text-white uppercase leading-none text-center">Neural <br /> Initialization</h1>
                    <p className="text-gray-500 font-mono text-[10px] uppercase mt-4 tracking-[0.3em]">Accessing Student Lab</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] ml-1">Student Neural ID</label>
                        <div className="relative group">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="email"
                                placeholder="name@university.ai"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-primary/50 outline-none transition-all duration-500 font-mono"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] ml-1">Access Passkey</label>
                        <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-primary/50 outline-none transition-all duration-500 font-mono"
                            />
                        </div>
                    </div>

                    <button className="w-full py-5 bg-white text-black font-black uppercase text-xs tracking-[0.3em] rounded-2xl hover:bg-primary hover:text-white transition-all duration-700 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                        Establish Session
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-[10px] text-gray-600 font-mono uppercase tracking-widest">
                        New Analyst? <button onClick={() => navigate('/signup')} className="text-primary hover:underline ml-2 transition-all">Recruit Candidate</button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;
