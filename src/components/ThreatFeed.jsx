import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, Smartphone, Database, Globe, Lock } from 'lucide-react';
import clsx from 'clsx';

const getIcon = (type) => {
    if (type.includes('SQL')) return <Database size={14} />;
    if (type.includes('XSS') || type.includes('Malware')) return <AlertCircle size={14} />;
    if (type.includes('DDoS')) return <Globe size={14} />;
    return <Lock size={14} />;
};

export default function ThreatFeed({ threats }) {
    const scrollRef = useRef(null);

    // Auto-scroll to top when new threats arrive (or bottom, depending on design. Here top is better for 'latest')
    // Actually, we render the list reverse-chronological so no need to scroll, just animating new items at the top.

    return (
        <div className="h-full w-full bg-black/80 backdrop-blur-sm border-l border-saudi-green/30 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-saudi-green/30 bg-saudi-green/5">
                <h3 className="text-saudi-green font-orbitron font-bold tracking-widest text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-alert-red animate-pulse" />
                    INTERCEPTED PACKETS
                </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-2 scrollbar-hide space-y-2">
                <AnimatePresence initial={false}>
                    {threats.map((threat) => (
                        <motion.div
                            key={threat.id}
                            initial={{ opacity: 0, x: 20, height: 0 }}
                            animate={{ opacity: 1, x: 0, height: 'auto' }}
                            exit={{ opacity: 0, x: 20, height: 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className="group relative"
                        >
                            <div className={clsx(
                                "p-3 rounded border border-l-4 transition-colors relative overflow-hidden",
                                threat.severity === 'high' ? "bg-alert-red/5 border-alert-red/30 border-l-alert-red" :
                                    threat.severity === 'medium' ? "bg-alert-gold/5 border-alert-gold/30 border-l-alert-gold" :
                                        "bg-saudi-green/5 border-saudi-green/30 border-l-saudi-green"
                            )}>

                                {/* Scanline overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-scan-line pointer-events-none" />

                                <div className="flex justify-between items-start mb-1">
                                    <div className="flex items-center gap-2">
                                        <span className={clsx(
                                            "text-xs font-bold font-mono px-1 rounded",
                                            threat.severity === 'high' ? "text-alert-red bg-alert-red/10" : "text-saudi-green bg-saudi-green/10"
                                        )}>
                                            {threat.status}
                                        </span>
                                        <span className="text-[10px] text-gray-500 font-mono">{threat.timestamp}</span>
                                    </div>
                                    {getIcon(threat.type)}
                                </div>

                                <div className="font-mono text-xs text-white/90 mb-0.5 truncate max-w-[200px]">
                                    SRC: <span className="text-saudi-accent">{threat.ip}</span>
                                </div>
                                <div className="font-mono text-[10px] text-gray-400 uppercase tracking-wider">
                                    TYPE: {threat.type}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="p-2 border-t border-saudi-green/20 text-[10px] text-center text-gray-500 font-mono">
                LIVE FEED // ENCRYPTED
            </div>
        </div>
    );
}
