import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { mockData } from '../data/mockData';
import { motion } from 'framer-motion';
import { BrainCircuit, Activity, Zap, Target } from 'lucide-react';

const MetricCard = ({ label, value, color, delay, icon: Icon }) => {
    const circleRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (value / 100) * circumference;

        gsap.to(circleRef.current, {
            strokeDashoffset: offset,
            duration: 2.5,
            delay,
            ease: "power4.out"
        });

        if (textRef.current) {
            gsap.fromTo(textRef.current,
                { innerText: 0 },
                { innerText: value, duration: 2, delay, snap: { innerText: 1 }, ease: "power2.out" }
            );
        }
    }, [value, delay]);

    const colorVar = `var(--${color})`;
    const glowVar = `var(--${color}-glow)`;

    return (
        <div className="flex flex-col items-center group">
            <div className="relative w-40 h-40 mb-6 transition-transform duration-500 group-hover:scale-110">
                <svg className="w-full h-full -rotate-90">
                    <circle cx="80" cy="80" r="45" className="fill-none stroke-white/5 stroke-[8]" />
                    <circle
                        ref={circleRef}
                        cx="80" cy="80" r="45"
                        className={`fill-none stroke-[8] transition-all duration-300`}
                        style={{
                            stroke: colorVar,
                            strokeDasharray: 2 * Math.PI * 45,
                            strokeDashoffset: 2 * Math.PI * 45,
                            filter: `drop-shadow(0 0 8px ${glowVar})`
                        }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span ref={textRef} className="text-3xl font-black text-white">0</span>
                    <span className="text-[10px] font-mono opacity-40 uppercase">%</span>
                </div>
            </div>
            <div className={`flex items-center gap-2 mb-2 p-2 bg-white/5 rounded-lg border border-white/10 group-hover:border-${color}/50 transition-colors`}>
                <Icon size={14} className={`text-${color}`} />
                <span className="text-[10px] font-mono text-white/60 tracking-widest uppercase">{label}</span>
            </div>
        </div>
    );
};

const CognitiveAnalysis = () => {
    const metrics = [
        { label: "Concept Gap", value: mockData.cognitiveProfile.conceptGap, color: "primary", icon: BrainCircuit },
        { label: "Time Pressure", value: mockData.cognitiveProfile.timePressure, color: "secondary", icon: Activity },
        { label: "Silly Mistakes", value: mockData.cognitiveProfile.sillyMistakes, color: "accent", icon: Zap },
        { label: "Confidence", value: 100 - mockData.cognitiveProfile.overconfidence, color: "primary", icon: Target },
    ];

    return (
        <section className="glass-card p-12 glow-border-primary relative overflow-hidden">
            <div className="flex items-center justify-between mb-16">
                <div>
                    <h2 className="text-3xl font-black tracking-tighter uppercase">Neural Mapping</h2>
                    <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.3em] mt-2">Active Cognitive Breakdown</p>
                </div>
                <div className="p-4 bg-primary/10 rounded-full border border-primary/20 animate-pulse-slow">
                    <BrainCircuit className="text-primary" size={32} />
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {metrics.map((m, i) => (
                    <MetricCard key={i} {...m} delay={i * 0.2} />
                ))}
            </div>

            <div className="mt-16 pt-10 border-t border-white/5 grid md:grid-cols-2 gap-10">
                {mockData.cognitiveProfile.insights.slice(0, 2).map((insight, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-white/5 rounded-3xl border border-white/10 group hover:border-primary/30 transition-all">
                        <div className="w-1.5 h-full bg-primary rounded-full" />
                        <p className="text-sm text-gray-400 group-hover:text-white transition-colors">
                            <span className="text-xs font-mono text-primary uppercase block mb-1">Observation-0{i + 1}</span>
                            {insight}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CognitiveAnalysis;
