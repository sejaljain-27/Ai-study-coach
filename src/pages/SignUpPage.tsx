import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, User, Mail, Lock, ChevronLeft, Target, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const SignUpPage: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 2) setStep(step + 1);
        else navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background relative overflow-hidden">
            {/* Ambient background mesh */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[120px]" />
            </div>

            <button
                onClick={() => navigate('/')}
                className="absolute top-10 left-10 flex items-center gap-2 text-[10px] font-mono text-white/40 hover:text-white transition-all uppercase tracking-widest group"
            >
                <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Abort Protocol
            </button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-12 w-full max-w-md relative z-10 border-white/5"
            >
                <div className="absolute top-0 right-0 p-6 font-mono text-[8px] text-white/10 tracking-[0.5em]">RECRUIT_PIPELINE // 0x12</div>

                <div className="flex flex-col items-center mb-12">
                    <div className="p-6 bg-secondary/10 rounded-3xl mb-6 border border-secondary/20 shadow-[0_0_30px_rgba(129,140,248,0.1)]">
                        <Brain size={48} className="text-secondary" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter text-white uppercase text-center leading-none">Recruit <br /> Candidate</h1>
                    <p className="text-gray-500 font-mono text-[10px] uppercase mt-4 tracking-[0.3em]">Neural Baseline Profile</p>
                </div>

                <form onSubmit={handleSignUp} className="space-y-6">
                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-3">
                                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] ml-1">Candidate Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-secondary transition-colors" size={20} />
                                        <input
                                            type="text"
                                            placeholder="Student Name"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-secondary/50 outline-none transition-all duration-500 font-mono"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] ml-1">Universal Neural ID</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-secondary transition-colors" size={20} />
                                        <input
                                            type="email"
                                            placeholder="id@university.ai"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-secondary/50 outline-none transition-all duration-500 font-mono"
                                            required
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-3">
                                    <label className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] ml-1">Secure Passkey</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-secondary transition-colors" size={20} />
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white text-sm focus:border-secondary/50 outline-none transition-all duration-500 font-mono"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="p-4 bg-secondary/5 border border-secondary/10 rounded-2xl">
                                    <p className="text-[9px] text-secondary font-mono uppercase tracking-widest text-center">
                                        Agreement: You permit the Neural Lab to analyze cognitive performance patterns for optimization.
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button className="w-full py-5 bg-secondary text-white font-black uppercase text-xs tracking-[0.3em] rounded-2xl hover:bg-white hover:text-secondary transition-all duration-700 shadow-[0_0_40px_rgba(129,140,248,0.2)]">
                        {step === 1 ? 'Next Protocol' : 'Initialize Recuit'}
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-[10px] text-gray-600 font-mono uppercase tracking-widest">
                        Bio-Signature Active? <button onClick={() => navigate('/login')} className="text-secondary hover:underline ml-2 transition-all">Resume Session</button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default SignUpPage;
