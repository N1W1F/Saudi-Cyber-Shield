import React from 'react';
import { NavLink } from 'react-router-dom';
import { Fingerprint, Scan, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
    return (
        <div className="h-screen w-full bg-black flex flex-col items-center justify-center relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-saudi-green/10 via-black to-black opacity-50" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

            <div className="z-10 text-center flex flex-col items-center gap-8">
                <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-saudi-green/20 blur-xl rounded-full animate-pulse" />
                    <Shield size={80} className="text-saudi-green relative z-10" />
                </motion.div>

                <div className="space-y-2">
                    <h1 className="text-4xl font-orbitron font-bold text-white tracking-[0.2em] text-glow">CYBER IMAGINATION</h1>
                    <p className="text-saudi-accent font-mono text-sm tracking-widest">NEURAL LINK // AUTHENTICATING SOUL SIGNATURE</p>
                </div>

                <NavLink to="/dashboard">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative px-8 py-4 bg-transparent border border-saudi-green text-saudi-green font-mono tracking-widest overflow-hidden rounded-sm hover:shadow-[0_0_30px_rgba(112,0,255,0.4)] transition-all"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            <Scan />
                            INITIATE NEURAL HANDSHAKE
                        </span>
                        <div className="absolute inset-0 bg-saudi-green/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </motion.button>
                </NavLink>
            </div>

            {/* Scan line effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-saudi-green/50 shadow-[0_0_20px_#006C35] animate-scan-line pointer-events-none" />
        </div>
    );
}
