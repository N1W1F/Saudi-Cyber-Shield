import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send, Cpu, Mic, Volume2 } from 'lucide-react';
import clsx from 'clsx';

const INITIAL_MESSAGES = [
    { id: 1, sender: 'SAQER', text: 'Peace be upon you, Commander. System integrity is at 98.4%. How can I assist you today?', time: 'Now' },
];

export default function AiCore() {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'COMMANDER', text: input, time: new Date().toLocaleTimeString() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI Response
        setTimeout(() => {
            const responses = [
                "Processing request through neural pathways...",
                "Analyzing threat vectors relative to your query.",
                "I have updated the firewall rules based on this input.",
                "Scanning dark web repositories for matches...",
                "Affirmative. Executing protocol 77."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const aiMsg = { id: Date.now() + 1, sender: 'SAQER', text: randomResponse, time: new Date().toLocaleTimeString() };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-full bg-black/60 backdrop-blur-sm p-4 gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-saudi-green/30 pb-4 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-saudi-green/50 flex items-center justify-center relative overflow-hidden">
                        <Cpu className="text-saudi-green animate-pulse-slow" />
                        <div className="absolute inset-0 bg-saudi-green/10 animate-ping opacity-20" />
                    </div>
                    <div>
                        <h1 className="text-xl font-orbitron font-bold text-white tracking-widest">S.A.Q.E.R</h1>
                        <p className="text-[10px] text-saudi-accent font-mono">SAUDI ADVANCED QUANTUM ELECTRONIC RESPONSE</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="h-8 w-32 bg-gray-900 rounded border border-gray-700 flex items-center justify-center overflow-hidden">
                        <motion.div
                            animate={{ height: ["20%", "80%", "40%", "90%", "30%"] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="w-1 bg-saudi-green mx-1 rounded-full"
                        />
                        <motion.div
                            animate={{ height: ["50%", "30%", "70%", "20%", "60%"] }}
                            transition={{ repeat: Infinity, duration: 2, delay: 0.1 }}
                            className="w-1 bg-saudi-green mx-1 rounded-full"
                        />
                        <motion.div
                            animate={{ height: ["30%", "90%", "20%", "60%", "40%"] }}
                            transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                            className="w-1 bg-saudi-green mx-1 rounded-full"
                        />
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 p-4 rounded-lg bg-black/20 border border-saudi-green/10">
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, x: msg.sender === 'SAQER' ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={clsx("flex flex-col max-w-[80%]", msg.sender === 'COMMANDER' ? "ml-auto items-end" : "items-start")}
                    >
                        <div className={clsx(
                            "p-4 rounded-lg border text-sm font-mono leading-relaxed relative overflow-hidden",
                            msg.sender === 'COMMANDER'
                                ? "bg-saudi-green/10 border-saudi-green/30 text-white rounded-tr-none"
                                : "bg-gray-900/80 border-gray-700 text-gray-300 rounded-tl-none"
                        )}>
                            {msg.text}
                            {msg.sender === 'SAQER' && <div className="absolute top-0 left-0 w-1 h-full bg-saudi-green" />}
                        </div>
                        <span className="text-[10px] text-gray-600 mt-1 font-mono">{msg.sender} • {msg.time}</span>
                    </motion.div>
                ))}

                {isTyping && (
                    <div className="flex items-center gap-1 text-saudi-green text-xs font-mono ml-4">
                        <span>SAQER IS THINKING</span>
                        <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }}>.</motion.span>
                        <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>.</motion.span>
                        <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>.</motion.span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="shrink-0 flex gap-2">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Enter command or query..."
                        className="w-full bg-black/40 border border-saudi-green/30 text-white font-mono p-4 pr-12 rounded focus:outline-none focus:border-saudi-green focus:shadow-[0_0_15px_rgba(0,108,53,0.2)] placeholder:text-gray-600 transition-all"
                    />
                    <Mic className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-saudi-green cursor-pointer" size={20} />
                </div>
                <button
                    onClick={handleSend}
                    className="bg-saudi-green/20 border border-saudi-green/50 text-saudi-green p-4 rounded hover:bg-saudi-green hover:text-white transition-all active:scale-95"
                >
                    <Send size={24} />
                </button>
            </div>
        </div>
    );
}
