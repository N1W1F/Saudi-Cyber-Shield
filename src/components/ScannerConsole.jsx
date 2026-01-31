import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Terminal, Search, Activity } from 'lucide-react';
import clsx from 'clsx';

export default function ScannerConsole() {
    const [ip, setIp] = useState('');
    const [status, setStatus] = useState('IDLE'); // IDLE, SCANNING, SAFE, DANGER
    const [logs, setLogs] = useState([]);
    const [progress, setProgress] = useState(0);
    const inputRef = useRef(null);

    const handleScan = (e) => {
        e.preventDefault();
        if (!ip || status === 'SCANNING') return;

        setStatus('SCANNING');
        setLogs([]);
        setProgress(0);

        const steps = [
            { msg: `Pinging ${ip}...`, delay: 500 },
            { msg: "Initiating Deep Packet Inspection...", delay: 1200 },
            { msg: "Checking Global Blacklists...", delay: 2000 },
            { msg: "Verifying SSL Certificates...", delay: 2800 },
            { msg: "Analyzing Traffic Pattern...", delay: 3500 },
        ];

        let currentStep = 0;

        const interval = setInterval(() => {
            if (currentStep < steps.length) {
                setLogs(prev => [...prev, steps[currentStep].msg]);
                currentStep++;
                setProgress(prev => prev + 20);
            } else {
                clearInterval(interval);
                finalizeScan();
            }
        }, 800);
    };

    const finalizeScan = () => {
        // Deterministic random result based on IP length to show both states easily
        const isSafe = ip.length % 2 === 0;
        setStatus(isSafe ? 'SAFE' : 'DANGER');
        setTimeout(() => {
            setStatus('IDLE');
            setIp('');
            setLogs([]);
            setProgress(0);
        }, 5000);
    };

    return (
        <div className="relative w-full h-full bg-black/90 border border-saudi-green/40 p-4 font-mono overflow-hidden rounded-lg box-glow flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-saudi-green/30 pb-2 mb-4">
                <div className="flex items-center gap-2 text-saudi-green">
                    <Terminal size={18} />
                    <span className="text-sm font-bold tracking-wider">HUNTER // IP SCANNER</span>
                </div>
                <Activity size={16} className={clsx("animate-pulse", status === 'SCANNING' ? 'text-alert-gold' : 'text-saudi-green')} />
            </div>

            {/* Main Display */}
            <div className="flex-1 flex flex-col justify-center items-center relative z-10">
                <AnimatePresence mode="wait">
                    {status === 'IDLE' && (
                        <motion.form
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onSubmit={handleScan} className="w-full max-w-md"
                        >
                            <div className="relative group">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-saudi-green/70">root@ksa-shield:~#</span>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={ip}
                                    onChange={(e) => setIp(e.target.value)}
                                    placeholder="ENTER TARGET IP"
                                    className="w-full bg-black/50 border border-saudi-green/50 p-3 pl-40 text-saudi-accent focus:outline-none focus:border-saudi-green focus:shadow-[0_0_15px_rgba(0,108,53,0.5)] transition-all font-bold tracking-widest uppercase"
                                    autoComplete="off"
                                />
                                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:text-saudi-accent text-saudi-green transition-colors">
                                    <Search size={20} />
                                </button>
                            </div>
                        </motion.form>
                    )}

                    {status === 'SCANNING' && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="w-full px-4"
                        >
                            <div className="mb-4 font-mono text-xs text-saudi-green/80 h-32 overflow-y-auto scrollbar-hide">
                                {logs.map((log, i) => (
                                    <div key={i} className="mb-1">
                                        <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span> {log}
                                    </div>
                                ))}
                            </div>
                            <div className="h-2 w-full bg-gray-900 rounded overflow-hidden relative">
                                <motion.div
                                    className="h-full bg-saudi-green relative"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                >
                                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                </motion.div>
                            </div>
                            <div className="mt-2 text-right text-xs text-saudi-green typing-cursor">
                                ANALYZING PACKETS... {(progress).toFixed(0)}%
                            </div>
                        </motion.div>
                    )}

                    {status === 'SAFE' && (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="text-center"
                        >
                            <div className="inline-flex items-center justify-center p-6 rounded-full border-4 border-saudi-green bg-saudi-green/10 mb-4 shadow-[0_0_50px_rgba(0,108,53,0.5)]">
                                <ShieldCheck size={64} className="text-saudi-green" />
                            </div>
                            <h2 className="text-2xl font-bold text-saudi-green tracking-widest mb-1">ACCESS GRANTED</h2>
                            <p className="text-saudi-accent text-sm">Target IP Verified Safe</p>
                        </motion.div>
                    )}

                    {status === 'DANGER' && (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="text-center"
                        >
                            <div className="inline-flex items-center justify-center p-6 rounded-full border-4 border-alert-red bg-alert-red/10 mb-4 shadow-[0_0_50px_rgba(255,69,0,0.5)] animate-pulse-slow">
                                <ShieldAlert size={64} className="text-alert-red" />
                            </div>
                            <h2 className="text-2xl font-bold text-alert-red tracking-widest mb-1 animate-glitch">THREAT DETECTED</h2>
                            <p className="text-alert-red/80 text-sm">Malicious Signature Found</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Background Decor */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(0,108,53,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,108,53,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>
    );
}
