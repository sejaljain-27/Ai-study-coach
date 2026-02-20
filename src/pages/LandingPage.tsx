import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/ui/hero-section-with-smooth-bg-shader';
import { Brain, Target, Zap, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import LearningLoop from '../components/LearningLoop';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();

    const features = [
        {
            title: "COGNITIVE MAPPING",
            desc: "Visualizing the hidden gaps in your understanding with neural precision.",
            icon: Brain,
            color: "primary",
            glow: "var(--primary-glow)"
        },
        {
            title: "RANK PROJECTION",
            desc: "Predictive modeling that simulates your growth across 720 scenario variables.",
            icon: Target,
            color: "secondary",
            glow: "var(--secondary-glow)"
        },
        {
            title: "STRATEGY LAB",
            desc: "Interactive simulation of high-pressure conditions to optimize recovery.",
            icon: Zap,
            color: "accent",
            glow: "var(--accent-glow)"
        }
    ];

    return (
        <div className="relative">
            <div className="relative">
                <HeroSection
                    title="Evolution of"
                    highlightText="Neural Intelligence"
                    description="The AI Study Coach doesn't just manage your schedule—it understands your brain's unique cognitive architecture. Welcome to the lab."
                    buttonText="ESTABLISH NEURAL LINK"
                    onButtonClick={() => navigate('/signup')}
                    colors={["#dcfce7", "#dbeafe", "#fef3c7", "#ede9fe", "#f0f9ff"]}
                    speed={0.1}
                    distortion={0.3}
                    veilOpacity="bg-black/10 backdrop-blur-[1px]"
                />

                {/* Navigation Arrows From Reference Image */}
                <button className="absolute left-10 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-black/60 transition-all z-20 group">
                    <ChevronRight size={24} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
                </button>
                <button className="absolute right-10 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-black/60 transition-all z-20 group">
                    <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="max-w-7xl mx-auto px-6 space-y-60 pb-60 relative">
                {/* Background Ambient Glows */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
                    <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />
                    <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />
                </div>

                {/* Features Section */}
                <section>
                    <div className="text-center mb-32">
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "0.2em" }}
                            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
                            className="text-primary font-mono text-[10px] uppercase block mb-6 transition-all"
                        >
                            Neural Modules Operational
                        </motion.span>
                        <h2 className="heading-xl tracking-tighter">Simulation <br /> <span className="text-gradient">Capabilities</span></h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className={`glass-card p-12 relative group cursor-pointer overflow-hidden border-white/5`}
                                style={{ boxShadow: `0 0 20px ${f.glow}11` } as any}
                            >
                                <div className={`w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center mb-10 border border-white/10 group-hover:border-${f.color}/50 transition-all duration-500`}>
                                    <f.icon className={i === 0 ? "text-primary" : i === 1 ? "text-secondary" : "text-accent"} size={40} />
                                </div>
                                <h3 className="text-3xl font-black mb-6 tracking-tighter uppercase">{f.title}</h3>
                                <p className="text-gray-500 leading-relaxed text-xs font-mono uppercase tracking-widest">
                                    {f.desc}
                                </p>

                                <div className="mt-12 flex items-center gap-2 text-[10px] font-black text-white/40 group-hover:text-white transition-colors uppercase tracking-[0.3em]">
                                    Initialize <ChevronRight size={12} />
                                </div>

                                {/* Hover Glow */}
                                <div className={`absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-20 transition-all duration-500 bg-${f.color}`} />
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Learning Loop Section */}
                <LearningLoop />

                {/* Final CTA */}
                <section className="relative overflow-hidden py-40 rounded-[3rem] text-center border border-white/5 glass-card bg-background/40">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
                    <div className="relative z-10 space-y-12">
                        <h2 className="heading-xl leading-[0.85]">Join The <br /> <span className="text-gradient">Vanguard</span></h2>
                        <p className="text-lg text-gray-500 max-w-xl mx-auto px-6 font-mono uppercase tracking-[0.2em] leading-relaxed">
                            Initialize your cognitive profile and dominate the strategic landscape with AI-driven insights.
                        </p>
                        <button
                            onClick={() => navigate('/signup')}
                            className="px-16 py-8 bg-white text-black font-black text-xs tracking-[0.4em] rounded-full hover:bg-primary hover:text-white transition-all duration-700 shadow-[0_0_80px_rgba(255,255,255,0.15)] uppercase"
                        >
                            Establish Neural Link
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default LandingPage;
