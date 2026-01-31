import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Wifi, AlertTriangle, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

const CITIES = [
    { name: 'RIYADH', servers: 42, load: 78, status: 'STABLE' },
    { name: 'JEDDAH', servers: 28, load: 45, status: 'STABLE' },
    { name: 'NEOM', servers: 55, load: 12, status: 'OPTIMAL' },
    { name: 'DAMMAM', servers: 30, load: 89, status: 'WARNING' },
];

const ServerNode = ({ id, status }) => (
    <motion.div
        whileHover={{ scale: 1.2 }}
        className={clsx(
            "w-3 h-3 rounded-sm",
            status === 'STABLE' || status === 'OPTIMAL' ? "bg-saudi-green/40 border border-saudi-green" :
                "bg-alert-red/40 border border-alert-red animate-pulse"
        )}
    />
);

export default function InfrastructureGrid() {
    return (
        <div className="p-8 h-full custom-scrollbar overflow-y-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-orbitron font-bold text-white tracking-widest flex items-center gap-3">
                    <Server className="text-blue-400" /> INFRASTRUCTURE GRID
                </h1>
                <p className="text-gray-500 font-mono text-sm mt-1">NATIONAL DATA CENTERS // LIVE STATUS</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {CITIES.map((city, idx) => (
                    <motion.div
                        key={city.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-black/40 border border-gray-800 rounded-lg p-6 relative overflow-hidden"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white font-orbitron">{city.name} PRIME</h2>
                                <div className="text-xs text-gray-500 font-mono">ZONE {String.fromCharCode(65 + idx)}-{idx * 10}</div>
                            </div>
                            <div className={clsx("px-3 py-1 rounded text-xs font-bold font-mono flex items-center gap-2",
                                city.status === 'WARNING' ? "bg-alert-red/10 text-alert-red" : "bg-saudi-green/10 text-saudi-green"
                            )}>
                                {city.status === 'WARNING' ? <AlertTriangle size={14} /> : <CheckCircle size={14} />}
                                {city.status}
                            </div>
                        </div>

                        {/* Stats Row */}
                        <div className="flex gap-8 mb-6 text-sm font-mono border-b border-gray-800 pb-4">
                            <div>
                                <div className="text-gray-500 mb-1">SERVER LOAD</div>
                                <div className={clsx("text-lg font-bold", city.load > 80 ? "text-alert-red" : "text-white")}>
                                    {city.load}%
                                </div>
                            </div>
                            <div>
                                <div className="text-gray-500 mb-1">ACTIVE NODES</div>
                                <div className="text-lg font-bold text-white">{city.servers}</div>
                            </div>
                            <div>
                                <div className="text-gray-500 mb-1">LATENCY</div>
                                <div className="text-lg font-bold text-white">{Math.floor(Math.random() * 20) + 5}ms</div>
                            </div>
                        </div>

                        {/* Visual Server Grid */}
                        <div className="flex flex-wrap gap-2">
                            {Array.from({ length: city.servers }).map((_, i) => (
                                <ServerNode key={i} id={i} status={city.status === 'WARNING' && i > city.servers - 5 ? 'WARNING' : 'STABLE'} />
                            ))}
                        </div>

                        {/* Background Decor */}
                        <Database className="absolute bottom-[-20px] right-[-20px] text-white/5 w-40 h-40" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
