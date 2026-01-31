import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLines = [
    "Initializing Kernel...",
    "Loading Security Modules...",
    "Connecting to National Defense Grid...",
    "Encrypting Data Streams...",
    "Establishing Secure Handshake...",
    "ACCESS GRANTED."
];

export default function BootLoader({ onComplete }) {
    const [lines, setLines] = useState([]);
    const [isBooting, setIsBooting] = useState(true);

    useEffect(() => {
        let delay = 0;
        bootLines.forEach((line, index) => {
            delay += Math.random() * 500 + 300;
            setTimeout(() => {
                setLines(prev => [...prev, line]);
                if (index === bootLines.length - 1) {
                    setTimeout(() => {
                        setIsBooting(false);
                        setTimeout(onComplete, 1000); // Wait for exit animation
                    }, 800);
                }
            }, delay);
        });
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isBooting && (
                <motion.div
                    className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center font-mono text-saudi-green"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="w-96 p-4 border border-saudi-green/30 bg-black/80 shadow-[0_0_30px_rgba(0,108,53,0.2)] rounded-sm">
                        <div className="flex items-center justify-between mb-4 border-b border-saudi-green/20 pb-2">
                            <span className="text-xs text-saudi-accent animate-pulse">SYSTEM BOOT</span>
                            <span className="text-xs">V.3.0.1</span>
                        </div>
                        <div className="flex flex-col space-y-2 h-48 overflow-hidden">
                            {lines.map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-sm"
                                >
                                    <span className="mr-2 text-saudi-green/50">{`>`}</span>
                                    {line}
                                </motion.div>
                            ))}
                            <div className="w-2 h-4 bg-saudi-green animate-blink inline-block" />
                        </div>
                        <div className="mt-4 h-1 w-full bg-saudi-green/20">
                            <motion.div
                                className="h-full bg-saudi-green shadow-[0_0_10px_#006C35]"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 4, ease: "linear" }}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
