import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, FileWarning, Globe, ShieldAlert, Lock } from 'lucide-react';

const LEAKS = [
    { id: 1, source: 'BlackMarket_V3', content: 'User credentials database leak detected for sector 7g...', risk: 'CRITICAL', origin: 'Eastern Europe' },
    { id: 2, source: 'Onion_Router_Node', content: 'Encrypted payload transmission intercepted. Signature match: RANSOM_X', risk: 'HIGH', origin: 'Unknown Proxy' },
    { id: 3, source: 'Deep_Forum_88', content: 'Blueprint schematics referenced in chat logs. Investigating...', risk: 'MEDIUM', origin: 'South East Asia' },
    { id: 4, source: 'X_Signal_Relay', content: 'Anomalous traffic pattern on port 449. Possible exfiltration attempt.', risk: 'HIGH', origin: 'North America' },
];

export default function DarkWebMonitor() {
    const [scrolledItems, setScrolledItems] = useState([...LEAKS, ...LEAKS]); // Duplicate for infinite scroll effect

    return (
        <div className="p-4 h-full flex flex-col gap-6">
            <header className="flex justify-between items-end border-b-2 border-alert-red/50 pb-4">
                <div>
                    <h1 className="text-3xl font-orbitron font-bold text-alert-red tracking-widest flex items-center gap-3 animate-pulse">
                        <Eye /> DARK WEB MONITOR
                    </h1>
                    <p className="text-alert-red/60 font-mono text-xs mt-1">SURVEILLANCE MODE: ACTIVE // DEEP PACKET INSPECTION</p>
                </div>
                <div className="bg-alert-red/10 border border-alert-red px-4 py-1 rounded">
                    <span className="text-alert-red font-bold font-mono text-sm">THREAT LEVEL: SEVERE</span>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-6 h-full min-h-0">
                {/* Live Feed Column */}
                <div className="col-span-8 bg-black/40 border border-alert-red/30 rounded-lg p-4 flex flex-col overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black to-transparent z-10" />
                    <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black to-transparent z-10" />

                    <h2 className="text-gray-400 font-mono text-sm mb-4 flex items-center gap-2">
                        <Globe size={16} /> INTERCEPTED COMMUNICATIONS
                    </h2>

                    <div className="space-y-4 overflow-y-auto no-scrollbar mask-gradient">
                        {scrolledItems.map((leak, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: idx * 0.2 }}
                                className="border-l-2 border-alert-red/50 bg-alert-red/5 p-4 font-mono text-sm relative overflow-hidden group hover:bg-alert-red/10 transition-colors"
                            >
                                <div className="flex justify-between text-xs text-gray-500 mb-2">
                                    <span>SOURCE: {leak.source}</span>
                                    <span>ORIGIN: {leak.origin}</span>
                                </div>
                                <div className="text-gray-300 group-hover:text-white group-hover:glitch-text transition-colors">
                                    {leak.content}
                                </div>
                                <div className="mt-2 inline-block px-2 py-0.5 bg-alert-red text-black text-[10px] font-bold rounded">
                                    {leak.risk}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Status Column */}
                <div className="col-span-4 space-y-6">
                    {/* Visualizer Placeholder */}
                    <div className="h-48 bg-black/40 border border-alert-red/30 rounded-lg p-4 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
                        <ShieldAlert size={64} className="text-alert-red/20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-alert-red font-mono text-xs animate-pulse">SEARCHING...</span>
                        </div>
                        {/* Scanning beam */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-alert-red/50 animate-scan-line blur-sm" />
                    </div>

                    {/* Stats */}
                    <div className="bg-black/40 border border-gray-800 rounded-lg p-4">
                        <h3 className="text-gray-400 font-mono text-xs mb-4">DATA LEAK METRICS</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">CREDENTIALS EXPOSED</span>
                                <span className="text-white font-mono">1,024</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1 rounded overflow-hidden">
                                <div className="h-full bg-alert-red w-[45%]" />
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">CARDS COMPROMISED</span>
                                <span className="text-white font-mono">82</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1 rounded overflow-hidden">
                                <div className="h-full bg-alert-red w-[12%]" />
                            </div>
                        </div>
                    </div>

                    {/* Encrypted File Effect */}
                    <div className="p-4 border border-dashed border-gray-700 rounded-lg flex items-center justify-center gap-4 opacity-50">
                        <Lock size={20} className="text-gray-500" />
                        <span className="text-xs text-gray-500 font-mono">ENCRYPTED ARCHIVE [LOCKED]</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
