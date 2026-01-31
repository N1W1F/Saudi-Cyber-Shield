import React from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Radio, Activity, Code, Lock } from 'lucide-react';
import clsx from 'clsx';

const OPERATORS = [
    { id: 1, name: 'CMDR. AL-SAUD', role: 'HEAD OF OPS', status: 'ONLINE', specialization: 'COMMAND', color: 'text-saudi-green' },
    { id: 2, name: 'AGT. KHALID', role: 'THREAT HUNTER', status: 'BUSY', specialization: 'OFFENSIVE', color: 'text-alert-red' },
    { id: 3, name: 'ENG. NOURA', role: 'CRYPTOGRAPHER', status: 'ONLINE', specialization: 'ENCRYPTION', color: 'text-blue-400' },
    { id: 4, name: 'SYS. OMAR', role: 'NET ADMIN', status: 'OFFLINE', specialization: 'INFRASTRUCTURE', color: 'text-gray-500' },
    { id: 5, name: 'AI SAQER', role: 'AUTONOMOUS', status: 'ONLINE', specialization: 'ARTIFICIAL INTEL', color: 'text-purple-400' },
    { id: 6, name: 'AGT. SAARA', role: 'FORENSICS', status: 'TRACING', specialization: 'ANALYSIS', color: 'text-yellow-400' },
];

export default function OperatorsRoster() {
    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-8 flex items-center justify-between border-b border-saudi-green/30 pb-4">
                <div>
                    <h1 className="text-3xl font-orbitron font-bold text-white tracking-widest flex items-center gap-3">
                        <UsersIcon /> CREW MANIFEST
                    </h1>
                    <p className="text-saudi-accent font-mono text-sm mt-1">ACTIVE SQUADRON // WATCH CYCLE 7</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-saudi-green/10 px-4 py-2 rounded border border-saudi-green/30 flex flex-col items-center">
                        <span className="text-xs text-gray-400 font-mono">ON DECK</span>
                        <span className="text-xl font-bold text-white">4/6</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {OPERATORS.map((op, idx) => (
                    <motion.div
                        key={op.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className={clsx(
                            "relative p-6 rounded-lg border bg-black/40 backdrop-blur-sm overflow-hidden group",
                            op.status === 'ONLINE' ? "border-saudi-green/40 shadow-[0_0_15px_rgba(0,108,53,0.1)]" :
                                op.status === 'BUSY' || op.status === 'TRACING' ? "border-alert-red/30" : "border-gray-800"
                        )}
                    >
                        {/* Background scanner effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 pointer-events-none" />

                        <div className="flex items-start justify-between mb-4">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 relative">
                                <User size={32} className={op.color} />
                                <div className={clsx("absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-black",
                                    op.status === 'ONLINE' ? "bg-saudi-green animate-pulse" :
                                        op.status === 'OFFLINE' ? "bg-gray-600" : "bg-alert-red animate-ping"
                                )} />
                            </div>
                            <div className="text-right">
                                <div className={clsx("font-mono text-xs px-2 py-1 rounded inline-block mb-1",
                                    op.status === 'ONLINE' ? "bg-saudi-green/20 text-saudi-green" :
                                        op.status === 'OFFLINE' ? "bg-gray-800 text-gray-500" : "bg-alert-red/20 text-alert-red"
                                )}>
                                    {op.status}
                                </div>
                                <div className="text-[10px] text-gray-500 font-mono">ID: {`OP-00${op.id}`}</div>
                            </div>
                        </div>

                        <h2 className="text-xl font-bold text-white font-orbitron">{op.name}</h2>
                        <div className="text-saudi-accent text-sm font-mono mb-4 tracking-wider">{op.role}</div>

                        <div className="space-y-2 border-t border-white/10 pt-4">
                            <div className="flex justify-between text-xs font-mono">
                                <span className="text-gray-500">SPECIALIZATION</span>
                                <span className={op.color}>{op.specialization}</span>
                            </div>
                            <div className="flex justify-between text-xs font-mono">
                                <span className="text-gray-500">SECURITY CLEARANCE</span>
                                <span className="text-white">LEVEL {6 - idx > 0 ? 6 - idx : 1}</span>
                            </div>
                        </div>

                        {/* Deco Elements */}
                        <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/20" />
                        <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/20" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function UsersIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-saudi-green"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    )
}
