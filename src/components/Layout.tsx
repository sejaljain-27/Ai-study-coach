import React from 'react';
import Navbar from './Navbar';
import VoiceMentor from './VoiceMentor';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen selection:bg-primary selection:text-white relative mesh-bg">
            <Navbar />
            <main className="relative transition-all duration-500">
                {children}
            </main>

            {/* AI Mentor Floating Component */}
            <VoiceMentor />

            <footer className="py-20 text-center border-t border-white/5 relative z-10 bg-background/50 backdrop-blur-md">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-20 text-left">
                        <div>
                            <h3 className="text-xl font-black mb-4 text-gradient uppercase tracking-tighter">AI STUDY COACH</h3>
                            <p className="max-w-xs text-[10px] text-gray-500 leading-relaxed font-mono uppercase tracking-widest">Cognitive performance simulation lab. Advanced intelligence modeling for the next generation of strategic minds.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.5em]">Modules</h4>
                                <ul className="text-[10px] space-y-2 text-gray-500 uppercase font-mono tracking-widest">
                                    <li className="hover:text-primary transition-colors cursor-pointer">Analysis Lab</li>
                                    <li className="hover:text-primary transition-colors cursor-pointer">Strategy Simulator</li>
                                    <li className="hover:text-primary transition-colors cursor-pointer">Rank Engine</li>
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.5em]">Legal</h4>
                                <ul className="text-[10px] space-y-2 text-gray-500 uppercase font-mono tracking-widest">
                                    <li className="hover:text-primary transition-colors cursor-pointer">Protocol</li>
                                    <li className="hover:text-primary transition-colors cursor-pointer">Neural Privacy</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <p className="font-mono text-[10px] text-gray-600 uppercase tracking-[0.5em]">
                        0xCOGNITIVE_STUDIO_2026 // ALL SYSTEMS GREEN
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
