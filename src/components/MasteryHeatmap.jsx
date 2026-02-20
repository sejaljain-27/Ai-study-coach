import React from 'react';
import { mockData } from '../data/mockData';
import { motion } from 'framer-motion';

const MasteryHeatmap = () => {
    const cells = Array.from({ length: 48 }, (_, i) => ({
        id: i,
        level: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'mid' : 'low'
    }));

    const getColorClass = (level) => {
        if (level === 'high') return 'bg-accent shadow-[0_0_15px_var(--accent-glow)]';
        if (level === 'mid') return 'bg-secondary shadow-[0_0_15px_var(--secondary-glow)]';
        return 'bg-primary/20';
    };

    return (
        <section className="glass-card p-12 glow-border-accent relative overflow-hidden h-full">
            <div className="flex flex-col md:flex-row justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-2xl font-black tracking-tight uppercase mb-2">Concept Mastery Cluster</h2>
                    <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Neural Stability Across Domains</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-accent shadow-[0_0_5px_var(--accent-glow)]" />
                        <span className="text-[10px] font-mono text-gray-500 uppercase">Mastered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-secondary shadow-[0_0_5px_var(--secondary-glow)]" />
                        <span className="text-[10px] font-mono text-gray-500 uppercase">Stable</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-3 mb-10 text-white">
                {cells.map((cell) => (
                    <motion.div
                        key={cell.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: cell.id * 0.01 }}
                        className={`aspect-square rounded-lg border border-white/5 hover:scale-110 transition-transform cursor-crosshair relative group ${getColorClass(cell.level)}`}
                    >
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/20 rounded-lg transition-opacity" />
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
                {mockData.masteryMetrics.map((m, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center group hover:bg-accent/10 hover:border-accent/30 transition-all">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">{m.subject}</span>
                        <div className="text-right">
                            <span className="text-lg font-black text-white group-hover:text-accent transition-colors">{m.mastery}%</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MasteryHeatmap;
