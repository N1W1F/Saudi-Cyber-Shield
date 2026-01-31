import React from 'react';
import { motion } from 'framer-motion';
import { Binary, FileSearch, Search, AlertOctagon, Microscope } from 'lucide-react';

export default function ForensicsLab() {
    return (
        <div className="p-8 h-full flex flex-col gap-8">
            <header className="flex items-center gap-4 border-b border-saudi-accent/30 pb-4">
                <Microscope size={40} className="text-saudi-accent" />
                <div>
                    <h1 className="text-3xl font-orbitron font-bold text-white tracking-widest">
                        XENODATA LAB
                    </h1>
                    <p className="text-gray-400 font-mono text-sm">ALIEN ARTIFACT ANALYSIS // DECODING...</p>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-8 h-full">
                {/* Code Rain / Decompilation View */}
                <div className="bg-black/80 border border-gray-700 rounded-lg p-4 font-mono text-xs text-saudi-green overflow-hidden relative">
                    <div className="absolute top-2 right-2 text-gray-500">HEX_DUMP.bin</div>
                    <div className="opacity-50 blur-[1px] select-none h-full overflow-hidden">
                        {Array.from({ length: 40 }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ x: -10 }} animate={{ x: 0 }}
                                transition={{ repeat: Infinity, duration: Math.random() * 2 + 1, repeatType: "reverse" }}
                            >
                                {Math.random().toString(16).substring(2, 14)} {Math.random().toString(16).substring(2, 14)} {Math.random().toString(16).substring(2, 14)}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Analysis Details */}
                <div className="space-y-6">
                    <div className="bg-saudi-accent/10 border border-saudi-accent rounded-lg p-6">
                        <div className="flex items-center gap-3 mb-4 text-saudi-accent">
                            <AlertOctagon />
                            <h2 className="font-bold tracking-widest">THREAT DETECTED</h2>
                        </div>
                        <div className="space-y-2 text-sm font-mono text-gray-300">
                            <div className="flex justify-between border-b border-white/10 pb-1">
                                <span>TYPE:</span> <span className="text-white">RANSOMWARE_V2</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-1">
                                <span>ORIGIN HASH:</span> <span className="text-white">#882A-992F</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-1">
                                <span>IMPACT:</span> <span className="text-alert-red">CRITICAL</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-black/40 border border-gray-700 rounded-lg p-6 flex flex-col items-center justify-center text-center h-40">
                        <div className="w-full bg-gray-800 h-2 rounded-full mb-4 overflow-hidden">
                            <motion.div
                                animate={{ width: ["0%", "40%", "45%", "90%"] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="h-full bg-saudi-accent"
                            />
                        </div>
                        <span className="text-xs text-gray-400 font-mono animate-pulse">DECRYPTING PAYLOAD...</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
