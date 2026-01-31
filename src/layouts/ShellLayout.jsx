import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Shield, Activity, Globe, Terminal, Server, Satellite, Users, Settings, Fingerprint, Eye } from 'lucide-react';
import clsx from 'clsx';

const NavItem = ({ to, icon: Icon, label }) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                clsx(
                    "flex items-center gap-3 p-3 rounded-md transition-all duration-300 group relative overflow-hidden",
                    isActive
                        ? "bg-saudi-green/20 text-saudi-green border border-saudi-green/50 shadow-[0_0_15px_rgba(0,108,53,0.3)]"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                )
            }
        >
            <Icon size={20} className="relative z-10" />
            <span className="font-mono text-sm tracking-widest relative z-10">{label}</span>

            {/* Hover scanner effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-saudi-green/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </NavLink>
    );
};

export default function ShellLayout() {
    const location = useLocation();
    const isLoginPage = location.pathname === '/';

    if (isLoginPage) {
        return <Outlet />;
    }

    return (
        <div className="flex h-screen w-full bg-void-black text-white overflow-hidden">

            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-saudi-green/20 bg-black/80 backdrop-blur-xl flex flex-col z-50">

                {/* Sidebar Header */}
                <div className="p-6 border-b border-saudi-green/20">
                    <div className="flex items-center gap-3">
                        <Shield className="text-saudi-green animate-pulse-slow" size={28} />
                        <div>
                            <h1 className="text-[10px] font-bold tracking-[0.2em] text-white">
                                CYBER <span className="text-saudi-green text-glow">IMAGINATION</span>
                            </h1>
                            <div className="text-[10px] text-saudi-accent font-mono">V.5.0 // ALIEN</div>
                        </div>
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2 no-scrollbar">
                    <NavItem to="/dashboard" icon={Activity} label="DASHBOARD" />
                    <NavItem to="/ai-core" icon={Terminal} label="AI CORE [SAQER]" />
                    <NavItem to="/dark-web" icon={Eye} label="DARK WEB" />
                    <NavItem to="/forensics" icon={Fingerprint} label="FORENSICS" />
                    <NavItem to="/infrastructure" icon={Server} label="INFRASTRUCTURE" />
                    <NavItem to="/satellite" icon={Satellite} label="SATELLITES" />
                    <NavItem to="/operators" icon={Users} label="OPERATORS" />
                </nav>

                {/* Footer / Config */}
                <div className="p-3 border-t border-saudi-green/20">
                    <NavItem to="/config" icon={Settings} label="SYSTEM CONFIG" />
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-900/10 via-black to-black">
                {/* Background Grid */}
                {/* Starfield Background */}
                <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-[#050505] to-black">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-150 contrast-150 mix-blend-overlay"></div>
                    {/* Stars */}
                    <div className="absolute inset-0 opacity-50 animate-pulse-slow"
                        style={{
                            backgroundImage: 'radial-gradient(white 1px, transparent 1px), radial-gradient(white 1px, transparent 1px)',
                            backgroundSize: '50px 50px, 100px 100px',
                            backgroundPosition: '0 0, 25px 25px'
                        }}
                    />
                    {/* Nebula Fog */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-saudi-green/10 via-transparent to-saudi-accent/5 opacity-40 blur-3xl animate-float" />
                </div>

                {/* Page Content */}
                <div className="relative z-10 h-full w-full overflow-hidden">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
