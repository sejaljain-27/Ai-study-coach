import React from 'react';
import CognitiveAnalysis from '../components/CognitiveAnalysis';
import PressureIndex from '../components/PressureIndex';
import RankEngine from '../components/RankEngine';
import Gamification from '../components/Gamification';

const Dashboard = () => {
    return (
        <div className="space-y-10 pb-20">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-white">SYSTEM OVERVIEW</h1>
                    <p className="text-gray-500 font-mono text-xs uppercase mt-2 tracking-widest">Cognitive State: Optimized | 0x44A1</p>
                </div>
                <div className="bg-neonCyan/10 px-6 py-3 border border-neonCyan/20 rounded-full text-neonCyan font-mono text-sm font-bold">
                    ESTIMATED RANK: #8,120
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
                <CognitiveAnalysis />
                <RankEngine />
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    <Gamification />
                </div>
                <div>
                    <PressureIndex />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
