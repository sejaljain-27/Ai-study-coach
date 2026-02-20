import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Mic, X, ChevronRight, Waveform } from 'lucide-react';
import { cn } from '../lib/utils';

export const VoiceMentor = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [sessionActive, setSessionActive] = useState(false);

    const toggleSession = () => {
        if (!sessionActive) {
            setSessionActive(true);
            setIsOpen(true);
        } else {
            setSessionActive(false);
            setIsOpen(false);
        }
    };

    return (
        <div className="fixed bottom-10 right-10 z-[500]">
            <div className="relative">
                {/* Pulsing Aura */}
                <AnimatePresence>
                    {sessionActive && (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1.5, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
                            className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"
                        />
                    )}
                </AnimatePresence>

                {/* Main Robot Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleSession}
                    className={cn(
                        "relative w-20 h-20 rounded-full flex items-center justify-center border-2 transition-all duration-500 shadow-2xl overflow-hidden",
                        sessionActive
                            ? "bg-primary border-white/40 shadow-primary/50"
                            : "bg-background/80 backdrop-blur-xl border-white/10 hover:border-primary/50"
                    )}
                >
                    {sessionActive ? (
                        <Bot className="text-white animate-pulse" size={36} />
                    ) : (
                        <div className="relative">
                            <Bot className="text-primary group-hover:text-white transition-colors" size={32} />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background" />
                        </div>
                    )}

                    {/* Animated scan line */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/10 to-white/0 w-full h-[200%] -translate-y-full hover:animate-[scan_2s_linear_infinite] pointer-events-none" />
                </motion.button>

                {/* Interaction Panel */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            className="absolute bottom-24 right-0 w-80 glass-card p-6 border-primary/30"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="font-black text-xs uppercase tracking-widest text-primary mb-1">Neural Mentor v2.4</h3>
                                    <p className="text-[10px] text-gray-500 uppercase font-mono tracking-tighter">Bio-Metric Sync: ACTIVE</p>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/5 rounded-lg text-gray-500">
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                                    <p className="text-xs text-white/80 leading-relaxed font-mono">
                                        "Candidate, your cognitive pressure is 15% lower than yesterday. Strategic readiness is optimal for the [Differential Equations] module."
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setIsListening(!isListening)}
                                        className={cn(
                                            "flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all",
                                            isListening ? "bg-accent text-black shadow-[0_0_20px_var(--accent-glow)]" : "bg-white/10 text-white hover:bg-white/20"
                                        )}
                                    >
                                        {isListening ? (
                                            <>
                                                <Mic size={14} className="animate-pulse" />
                                                Listening...
                                            </>
                                        ) : (
                                            <>
                                                <Mic size={14} />
                                                Speak Command
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                                    <button className="text-[8px] font-mono text-gray-500 uppercase text-left hover:text-primary transition-colors flex items-center gap-1">
                                        <ChevronRight size={10} /> Sync Progress
                                    </button>
                                    <button className="text-[8px] font-mono text-gray-500 uppercase text-left hover:text-primary transition-colors flex items-center gap-1">
                                        <ChevronRight size={10} /> View Protocol
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default VoiceMentor;
