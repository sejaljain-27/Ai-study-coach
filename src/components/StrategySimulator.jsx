import React, { useState } from 'react';
import { mockData } from '../data/mockData';
import { Sliders, Zap, TrendingUp, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const StrategySimulator = () => {
    const [accuracy, setAccuracy] = useState(mockData.strategySimulator.currentAccuracy);
    const [speed, setSpeed] = useState(mockData.strategySimulator.currentSpeed);
    const [mistakes, setMistakes] = useState(mockData.strategySimulator.sillyMistakes);

    const calculateImprovement = () => {
        const improvement = (accuracy * 40) + (speed * 30) - (mistakes * 50);
        return Math.floor(improvement / 10);
    };

    const projectedRank = mockData.rankEngine.projectedRank - (calculateImprovement() * 100);

    const SliderField = ({ label, value, onChange, min, max, color }) => (
        <div className="space-y-4">
            <div className="flex justify-between items-center text-xs font-mono uppercase tracking-widest text-gray-400">
                <span>{label}</span>
                <span className={`text-${color} font-bold`}>{value}%</span>
            </div>
            <input
                type="range"
                min={min} max={max} value={value}
                onChange={(e) => onChange(parseInt(e.target.value))}
                className={`w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-${color}`}
            />
        </div>
    );

    return (
        <section className="glass-card p-12 glow-border-accent relative overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-16">
                <div className="space-y-10">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-accent/10 rounded-xl border border-accent/20">
                            <Sliders className="text-accent" />
                        </div>
                        <h2 className="text-2xl font-black tracking-tight uppercase">Strategy Simulator</h2>
                    </div>

                    <div className="space-y-8">
                        <SliderField label="Accuracy focus" value={accuracy} onChange={setAccuracy} min={0} max={100} color="primary" />
                        <SliderField label="Solving Speed" value={speed} onChange={setSpeed} min={20} max={100} color="secondary" />
                        <SliderField label="Mistake Control" value={mistakes} onChange={setMistakes} min={0} max={60} color="accent" />
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <Info className="text-white/40 mt-1" size={16} />
                        <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-widest">
                            Simulation mode uses neural weights to approximate potential rank shifts based on historical cohort data.
                        </p>
                    </div>
                </div>

                <div className="relative flex flex-col justify-center items-center text-center p-10 bg-accent/5 rounded-[3rem] border border-accent/10">
                    <div className="mb-6">
                        <Zap className="text-accent inline-block mb-4 animate-pulse" size={40} />
                        <h3 className="text-xl font-bold text-gray-400 uppercase tracking-widest">Projected Improvement</h3>
                    </div>

                    <div className="text-8xl font-black text-white tracking-tighter mb-4 shadow-accent/20 drop-shadow-2xl">
                        #{projectedRank < 1 ? 1 : projectedRank}
                    </div>

                    <div className="flex items-center gap-2 text-accent font-bold font-mono">
                        <TrendingUp size={20} />
                        <span>+{calculateImprovement()}% EFFICIENCY GAIN</span>
                    </div>

                    {/* Background decorative elements */}
                    <div className="absolute top-0 right-0 p-6 font-mono text-[8px] text-accent/20 tracking-[0.4em]">SIM_VERSION: 1.0.4</div>
                </div>
            </div>
        </section>
    );
};

export default StrategySimulator;
