import React from 'react';
import CognitiveAnalysis from '../components/CognitiveAnalysis';
import PressureIndex from '../components/PressureIndex';

const Analysis = () => {
    return (
        <div className="space-y-10 pb-20">
            <div>
                <h1 className="text-4xl font-black text-white uppercase">Neural Analysis</h1>
                <p className="text-gray-500 font-mono text-xs uppercase mt-2 tracking-widest">Deep cognitive load breakdown</p>
            </div>
            <CognitiveAnalysis />
            <PressureIndex />
        </div>
    );
};

export default Analysis;
