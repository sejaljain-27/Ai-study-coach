import React from 'react';
import { mockData } from '../data/mockData';
import { motion } from 'framer-motion';
import { Trophy, Cpu } from 'lucide-react';

const Gamification = () => {
    // Ensure mockData has the properties we expect, even if they changed names
    const level = mockData.gamification.level || 1;
    const levelTitle = mockData.gamification.levelTitle || "Optimizer";
    const skills = mockData.gamification.skills || [];
    const badges = mockData.gamification.badges || [];

    return (
        <section className="glass-card p-12 glow-border-primary overflow-hidden relative">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-16">
                <div className="text-white">
                    <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Neural Progress</h2>
                    <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.3em]">Tier: {levelTitle}</p>
                </div>
                <div className="flex items-center gap-4 text-white">
                    <div className="text-right">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block">Total XP</span>
                        <span className="text-2xl font-black text-primary">{mockData.gamification.xp}</span>
                    </div>
                    <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                        <Trophy className="text-primary" size={24} />
                    </div>
                </div>
            </div>

            {/* XP Bar */}
            <div className="mb-16">
                <div className="flex justify-between items-end mb-4 text-white">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30">
                            <span className="text-xl font-black text-primary">{level}</span>
                        </div>
                        <span className="text-sm font-black uppercase tracking-widest text-white/80">Level Progression</span>
                    </div>
                    <span className="font-mono text-xs text-primary font-bold uppercase tracking-widest">82% TO LVL {level + 1}</span>
                </div>
                <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10 p-1">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '82%' }}
                        transition={{ duration: 2, ease: "circOut" }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_var(--primary-glow)]"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
                {/* Skills */}
                <div className="space-y-6">
                    <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-6">Active Skill Clusters</h3>
                    {skills.map((skill, i) => (
                        <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-primary/40 transition-all group">
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-black text-sm uppercase tracking-tight text-white/80 group-hover:text-primary transition-colors">{skill.name}</span>
                                <Cpu size={14} className="text-primary opacity-40" />
                            </div>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <div key={s} className={`h-1.5 flex-1 rounded-full ${s <= skill.level ? 'bg-primary' : 'bg-white/10'}`} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Badges */}
                <div className="space-y-6">
                    <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-6">Neural Achievements</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {badges.map((badge, i) => (
                            <div key={i} className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-primary/5 hover:glow-border-primary transition-all group">
                                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <span className="text-2xl">{badge.icon}</span>
                                </div>
                                <span className="text-[10px] font-black text-white/60 text-center uppercase tracking-tighter leading-tight">{badge.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Gamification;
