import React from 'react';
import { mockData } from '../data/mockData';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

const StudyPlan = () => {
    const plan = mockData.adaptiveStudyPlan || [];

    return (
        <section className="glass-card p-12 glow-border-secondary relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-16">
                <div className="text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-secondary/10 rounded-xl border border-secondary/20">
                            <Calendar className="text-secondary" size={24} />
                        </div>
                        <h2 className="text-3xl font-black tracking-tighter uppercase">Adaptive Protocol</h2>
                    </div>
                    <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">7-Day Dynamic Optimization Schedule</p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-secondary px-6 py-2 bg-secondary/10 border border-secondary/20 rounded-full">
                    <motion.div
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-secondary"
                    />
                    SYNCED WITH NEURAL ENGINE
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {plan.map((day, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="glass-card p-6 flex flex-col group cursor-pointer hover:bg-secondary/10 hover:border-secondary/30 transition-all min-h-[180px]"
                    >
                        <span className="text-[10px] font-mono text-gray-600 mb-2 uppercase">Protocol {i + 1}</span>
                        <span className="text-lg font-black text-white mb-6 uppercase tracking-tighter">{day.day.substring(0, 3)}</span>

                        <div className="mt-auto space-y-4">
                            {day.sessions && day.sessions.map((session, j) => (
                                <div key={j} className="text-[10px] text-gray-500 leading-tight border-l border-white/10 pl-3 group-hover:border-secondary/50">
                                    <span className="text-secondary block mb-1 font-bold">{session.time}</span>
                                    {session.subject}
                                </div>
                            ))}
                        </div>
                        <div className="pt-4 mt-2 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[10px] text-secondary font-bold uppercase">
                            LAUNCH <ChevronRight size={12} />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default StudyPlan;
