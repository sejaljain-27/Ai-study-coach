import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Brain, LayoutDashboard, Database, Target, Trophy, LogIn } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Analysis', path: '/analysis', icon: Database },
        { name: 'Strategy', path: '/strategy', icon: Target },
        { name: 'Performance', path: '/performance', icon: Trophy },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-6 transition-all duration-500 pointer-events-none">
            <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
                <Link to="/" className="flex items-center gap-3 group bg-background/40 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-2xl hover:bg-background/60 transition-all duration-500">
                    <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary transition-all duration-500 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                        <Brain className="text-white" size={20} />
                    </div>
                    <span className="font-black text-xl tracking-tighter text-white uppercase group-hover:text-primary transition-colors">COGNITIVE_LAB</span>
                </Link>

                <div className="hidden lg:flex items-center gap-2 p-2 bg-background/40 backdrop-blur-xl border border-white/10 rounded-2xl">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500",
                                    isActive
                                        ? "bg-primary text-white shadow-[0_0_25px_var(--primary-glow)]"
                                        : "text-gray-500 hover:text-white hover:bg-white/5"
                                )
                            }
                        >
                            <item.icon size={14} />
                            {item.name}
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <NavLink to="/login" className="bg-background/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl text-gray-500 hover:text-white hover:border-primary/40 transition-all duration-500">
                        <LogIn size={20} />
                    </NavLink>
                    <NavLink
                        to="/signup"
                        className="bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] px-8 py-5 rounded-2xl hover:bg-primary hover:text-white transition-all duration-700 shadow-[0_0_30px_rgba(255,255,255,0.1)] border-4 border-transparent hover:border-white/20"
                    >
                        INITIALIZE
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
