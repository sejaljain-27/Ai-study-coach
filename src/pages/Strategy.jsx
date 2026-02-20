import React from 'react';
import StrategySimulator from '../components/StrategySimulator';
import StudyPlan from '../components/StudyPlan';

const Strategy = () => {
    return (
        <div className="space-y-10 pb-20">
            <div>
                <h1 className="text-4xl font-black text-white uppercase">Strategy Lab</h1>
                <p className="text-gray-500 font-mono text-xs uppercase mt-2 tracking-widest">Permutation testing & optimization</p>
            </div>
            <StrategySimulator />
            <StudyPlan />
        </div>
    );
};

export default Strategy;
