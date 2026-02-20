import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { mockData } from '../data/mockData';
import { motion } from 'framer-motion';
import { Activity, Thermometer, AlertTriangle } from 'lucide-react';

const PressureIndex = () => {
    const needleRef = useRef(null);

    useEffect(() => {
        if (needleRef.current) {
            const rotation = (mockData.cognitivePressureIndex.value / 10) * 180 - 90;
            gsap.to(needleRef.current, {
                rotation: rotation,
                duration: 3,
                ease: "elastic.out(1, 0.5)",
                delay: 0.5
            });
        }
    }, []);

    return (
        <section className="glass-card p-12 glow-border-secondary relative overflow-hidden h-full">
            <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-secondary/10 rounded-xl border border-secondary/20">
                    <Activity className="text-secondary" />
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Pressure Index</h2>
            </div>

            <div className="relative flex flex-col items-center">
                {/* Gauge */}
                <div className="relative w-64 h-32 overflow-hidden">
                    <div className="absolute top-0 w-64 h-64 rounded-full border-[16px] border-white/5 border-b-transparent" />
                    <div
                        className="absolute top-0 w-64 h-64 rounded-full border-[16px] border-transparent border-t-secondary/20 shadow-[0_0_20px_var(--secondary-glow)]"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}
                    />

                    {/* Needle */}
                    <div
                        ref={needleRef}
                        className="absolute bottom-0 left-1/2 w-1 h-32 bg-gradient-to-t from-secondary to-white origin-bottom -translate-x-1/2"
                        style={{ transform: 'rotate(-90deg)' }}
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]" />
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <div className="text-5xl font-black text-white mb-2">{mockData.cognitivePressureIndex.value}/10</div>
                    <p className="text-xs font-mono text-secondary uppercase tracking-widest font-bold">
                        Status: {mockData.cognitivePressureIndex.status}
                    </p>
                </div>
            </div>

            <div className="mt-10 p-4 bg-secondary/5 rounded-2xl border border-secondary/10 flex gap-4">
                <AlertTriangle className="text-secondary shrink-0" size={18} />
                <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
                    {mockData.cognitivePressureIndex.insight}
                </p>
            </div>

            {/* Decorative gradient */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/5 blur-3xl rounded-full" />
        </section>
    );
};

export default PressureIndex;
