import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { mockData } from '../data/mockData';
import { Target, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const RankEngine = () => {
    const countRef = useRef(null);
    const chartRef = useRef(null);

    useEffect(() => {
        if (countRef.current) {
            gsap.fromTo(countRef.current,
                { innerText: mockData.rankEngine.projectedRank + 5000 },
                {
                    innerText: mockData.rankEngine.projectedRank,
                    duration: 3,
                    snap: { innerText: 1 },
                    ease: "power4.out"
                }
            );
        }

        if (chartRef.current) {
            const points = chartRef.current.querySelectorAll('.rank-point');
            gsap.fromTo(points,
                { scaleY: 0, opacity: 0 },
                { scaleY: 1, opacity: 1, duration: 1, stagger: 0.1, ease: "back.out(2)" }
            );
        }
    }, []);

    return (
        <section className="glass-card p-12 glow-border-primary relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between gap-10">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                            <Target className="text-primary" size={24} />
                        </div>
                        <h2 className="text-2xl font-black tracking-tight uppercase">Rank Prediction Engine</h2>
                    </div>

                    <div className="mb-10">
                        <div className="text-7xl font-black text-white tracking-tighter mb-2" ref={countRef}>
                            {mockData.rankEngine.projectedRank}
                        </div>
                        <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">Projected National Rank</p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-xs font-mono mb-2 uppercase tracking-widest text-gray-400">
                                <span>Confidence Interval</span>
                                <span>{mockData.rankEngine.confidenceInterval}%</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${mockData.rankEngine.confidenceInterval}%` }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                    className="h-full bg-primary shadow-[0_0_15px_var(--primary-glow)]"
                                />
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                            <TrendingUp className="text-primary mt-1" size={18} />
                            <p className="text-xs text-gray-400 leading-relaxed italic">
                                AI projection suggests a 12% rank jump if strategy optimization protocols are followed.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex items-end justify-between gap-2 h-64 bg-white/5 rounded-3xl p-6 border border-white/10" ref={chartRef}>
                    {[40, 50, 45, 60, 55, 75, 70, 85, 90, 100].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end">
                            <div
                                className="w-full bg-gradient-to-t from-primary/20 to-primary rounded-t-lg rank-point origin-bottom transition-all group-hover:to-white"
                                style={{ height: `${h}%` }}
                            />
                            <span className="text-[8px] font-mono mt-2 text-gray-600 group-hover:text-primary transition-colors uppercase">WK{i + 1}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RankEngine;
