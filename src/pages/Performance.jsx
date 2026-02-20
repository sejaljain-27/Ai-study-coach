import React from 'react';
import MasteryHeatmap from '../components/MasteryHeatmap';
import RankEngine from '../components/RankEngine';

const Performance = () => {
    return (
        <div className="space-y-10 pb-20">
            <div>
                <h1 className="text-4xl font-black text-white uppercase">Rank Trajectory</h1>
                <p className="text-gray-500 font-mono text-xs uppercase mt-2 tracking-widest">Mastery tracking & prediction</p>
            </div>
            <MasteryHeatmap />
            <RankEngine />
        </div>
    );
};

export default Performance;
