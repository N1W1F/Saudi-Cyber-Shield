import React from 'react';
import { motion } from 'framer-motion';
import { useSimulation } from '../context/SimulationContext';
import GlobeView from '../components/GlobeView';
import ThreatFeed from '../components/ThreatFeed';
import ScannerConsole from '../components/ScannerConsole';
import AnalyticsHolograms from '../components/AnalyticsHolograms';
import { Shield, Activity } from 'lucide-react';

export default function Dashboard() {
    const { threats, stats } = useSimulation();

    return (
        <div className="p-4 h-full overflow-hidden">
            {/* === Main Container (Bento Grid) === */}
            <div className="relative z-10 max-w-[1920px] mx-auto h-[calc(100vh-4rem)] grid grid-cols-12 grid-rows-12 gap-4">

                {/* Header Area (Rows 1-2, Cols 1-12) */}
                <header className="col-span-12 row-span-1 flex items-center justify-between px-6 py-2 border-b border-saudi-green/30 bg-black/60 backdrop-blur-md rounded-lg shadow-[0_0_20px_rgba(112,0,255,0.2)]">
                    <div className="flex items-center gap-4">
                        <Shield size={32} className="text-saudi-green animate-pulse-slow" />
                        <div>
                            <h1 className="text-2xl font-orbitron font-bold tracking-[0.2em] text-white">
                                CYBER <span className="text-saudi-green text-glow">IMAGINATION</span>
                            </h1>
                            <div className="flex items-center gap-2 text-[10px] text-saudi-accent/70 font-mono">
                                <span className="w-2 h-2 rounded-full bg-saudi-green animate-ping" />
                                NEBULA LINK ONLINE // SECTOR 9
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 font-mono text-xs">
                        <div className="flex col gap-1 text-right">
                            <span className="text-gray-500">HULL INTEGRITY</span>
                            <span className="text-saudi-green text-lg font-bold">{stats.systemIntegrity.toFixed(1)}%</span>
                        </div>
                        <div className="flex col gap-1 text-right">
                            <span className="text-gray-500">INTRUSIONS</span>
                            <span className="text-alert-red text-lg font-bold animate-pulse">{stats.activeThreats}</span>
                        </div>
                        <div className="flex col gap-1 text-right">
                            <span className="text-gray-500">THREATS VAPORIZED</span>
                            <span className="text-saudi-accent text-lg font-bold">{stats.totalBlocked.toLocaleString()}</span>
                        </div>
                    </div>
                </header>

                {/* Left Panel: Analytics (Rows 2-12, Cols 1-3) */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.005, borderColor: '#006C35' }}
                    className="col-span-3 row-span-11 glass-panel rounded-lg p-4 border border-saudi-green/20 relative z-30 flex flex-col"
                >
                    <div className="flex items-center gap-2 mb-4 text-saudi-accent border-b border-saudi-green/20 pb-2 flex-shrink-0">
                        <Activity size={16} />
                        <h2 className="text-sm font-bold tracking-widest">ANALYTIC CORE</h2>
                    </div>
                    <div className="flex-1 overflow-auto scrollbar-hide">
                        <AnalyticsHolograms stats={stats} />
                    </div>
                </motion.div>

                {/* Center: Globe (Rows 2-8, Cols 4-9) */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.8 }}
                    className="col-span-6 row-span-7 relative z-0 rounded-lg overflow-hidden border border-saudi-green/10 bg-black/20"
                >
                    <GlobeView />
                </motion.div>

                {/* Right Panel: Threat Feed (Rows 2-12, Cols 10-12) */}
                <motion.div
                    initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.005, borderColor: '#006C35' }}
                    className="col-span-3 row-span-11 glass-panel rounded-lg overflow-hidden border border-saudi-green/20 relative z-30"
                >
                    <ThreatFeed threats={threats} />
                </motion.div>

                {/* Bottom Center: Scanner Console (Rows 9-12, Cols 4-9) */}
                <motion.div
                    initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.01 }}
                    className="col-span-6 row-span-4 glass-panel rounded-lg border border-saudi-green/20 overflow-hidden relative z-30"
                >
                    <ScannerConsole />
                </motion.div>

            </div>
        </div>
    );
}
