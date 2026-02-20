import React, { useEffect, useRef } from 'react';
import { RefreshCcw, Brain, Target, Zap, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const LearningLoop: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const icons = containerRef.current.querySelectorAll('.loop-icon');
        const tl = gsap.timeline({ repeat: -1 });

        icons.forEach((icon, i) => {
            tl.to(icon, {
                scale: 1.2,
                color: "#38bdf8",
                duration: 0.5,
                ease: "power2.out"
            }, i * 1.5)
                .to(icon, {
                    scale: 1,
                    color: "rgba(255,255,255,0.2)",
                    duration: 0.5,
                    ease: "power2.in"
                }, (i * 1.5) + 0.8);
        });

        const loopCircle = containerRef.current.querySelector('.loop-circle');
        if (loopCircle) {
            gsap.to(loopCircle, {
                rotate: 360,
                duration: 60,
                repeat: -1,
                ease: "none"
            });
        }
    }, []);

    const steps = [
        { icon: Zap, label: "MOCK_SESSION" },
        { icon: Brain, label: "NEURAL_ANALYSIS" },
        { icon: Target, label: "STRATEGY_UPDATE" },
        { icon: ShieldCheck, label: "PERFORMANCE_BOOST" }
    ];

    return (
        <section className="py-20 flex flex-col items-center">
            <div className="text-center mb-24">
                <span className="text-primary font-mono text-[10px] uppercase tracking-[0.5em] block mb-4">Evolutionary Cycle</span>
                <h2 className="heading-xl tracking-tighter">Cognitive <br /> <span className="text-gradient">Feedback</span></h2>
            </div>

            <div className="relative w-[500px] h-[500px] flex items-center justify-center scale-75 md:scale-100" ref={containerRef}>
                {/* Rotating ring */}
                <div className="absolute inset-0 border border-white/5 rounded-full loop-circle shadow-[inset_0_0_50px_rgba(56,189,248,0.05)]" />
                <div className="absolute inset-10 border border-white/5 rounded-full loop-circle" style={{ animationDirection: 'reverse' }} />

                {steps.map((Step, i) => {
                    const angle = (i * 90) * (Math.PI / 180);
                    const x = Math.cos(angle) * 220;
                    const y = Math.sin(angle) * 220;

                    return (
                        <div
                            key={i}
                            className="absolute flex flex-col items-center group transition-all duration-700"
                            style={{ transform: `translate(${x}px, ${y}px)` }}
                        >
                            <div className="w-24 h-24 rounded-3xl bg-background/40 backdrop-blur-xl border border-white/10 flex items-center justify-center loop-icon text-white/20 group-hover:bg-primary/10 group-hover:border-primary/40 group-hover:text-primary transition-all duration-500 shadow-2xl relative">
                                <Step.icon size={36} />
                                {/* Glow pulse behind icon */}
                                <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="mt-6 text-[9px] font-mono font-black tracking-[0.3em] text-gray-600 group-hover:text-primary uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap">
                                {Step.label}
                            </span>
                        </div>
                    );
                })}

                <div className="flex flex-col items-center">
                    <div className="relative">
                        <RefreshCcw size={48} className="text-white/10" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="w-12 h-12 border-t-2 border-primary/20 rounded-full" />
                        </motion.div>
                    </div>
                    <span className="text-[9px] font-mono text-white/20 uppercase tracking-[0.5em] mt-8">CoreSync_Active</span>
                </div>
            </div>

            <div className="max-w-xl text-center mt-32 px-6">
                <p className="text-[10px] text-gray-600 leading-relaxed font-mono uppercase tracking-[0.2em] bg-white/5 px-8 py-4 rounded-2xl border border-white/5 shadow-inner">
                    Systems refine neural weights every 1,200ms based on bio-feedback and situational stress load.
                </p>
            </div>
        </section>
    );
};

export default LearningLoop;
