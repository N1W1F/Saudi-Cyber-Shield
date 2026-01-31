import React from 'react';
import { motion } from 'framer-motion';
import { Satellite, Globe, Map, Target } from 'lucide-react';

export default function SatelliteCommand() {
    return (
        <div className="h-full w-full relative bg-gray-900 rounded-lg overflow-hidden flex flex-col items-center justify-center">

            {/* Realistic Globe Placeholder (Ideally would be a 3D component) */}
            <div className="absolute inset-0 z-0">
                {/* This grid represents a simplified orbital map */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)] opacity-80" />
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #4ade80 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                />
            </div>

            <div className="relative z-10 text-center space-y-6">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="inline-block"
                >
                    <Satellite size={120} className="text-white/20" />
                </motion.div>

                <div>
                    <h1 className="text-4xl font-orbitron font-bold text-white tracking-[0.3em]">SAT-COM LINK</h1>
                    <p className="text-saudi-green font-mono tracking-widest mt-2 animate-pulse">ESTABLISHING ORBITAL UPPLINK...</p>
                </div>

                <div className="grid grid-cols-3 gap-8 mt-12 p-8 bg-black/50 backdrop-blur-md rounded-lg border border-white/10">
                    <div className="text-center">
                        <Globe className="mx-auto text-blue-400 mb-2" />
                        <div className="text-xs text-gray-400 font-mono">COVERAGE</div>
                        <div className="text-lg font-bold text-white">99.9%</div>
                    </div>
                    <div className="text-center">
                        <Target className="mx-auto text-alert-red mb-2" />
                        <div className="text-xs text-gray-400 font-mono">TARGETS</div>
                        <div className="text-lg font-bold text-white">0</div>
                    </div>
                    <div className="text-center">
                        <Map className="mx-auto text-saudi-green mb-2" />
                        <div className="text-xs text-gray-400 font-mono">REGION</div>
                        <div className="text-lg font-bold text-white">MENA</div>
                    </div>
                </div>
            </div>

            {/* Orbital Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none" />
        </div>
    );
}
