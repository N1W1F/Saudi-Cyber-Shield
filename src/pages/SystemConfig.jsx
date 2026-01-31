import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Volume2, Monitor, Shield, Power, Gauge } from 'lucide-react';
import clsx from 'clsx';

const ConfigSection = ({ title, icon: Icon, children }) => (
    <div className="bg-black/40 backdrop-blur-md rounded-lg border border-saudi-green/20 p-6 mb-6">
        <div className="flex items-center gap-3 mb-6 border-b border-saudi-green/10 pb-2">
            <Icon className="text-saudi-green" size={20} />
            <h2 className="text-lg font-orbitron tracking-widest text-white">{title}</h2>
        </div>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

const Toggle = ({ label, active, onClick }) => (
    <div className="flex items-center justify-between group cursor-pointer" onClick={onClick}>
        <span className="text-gray-300 font-mono text-sm group-hover:text-saudi-green transition-colors">{label}</span>
        <div className={clsx("w-12 h-6 rounded-full relative transition-colors duration-300", active ? "bg-saudi-green/20 border border-saudi-green" : "bg-gray-800 border border-gray-700")}>
            <div className={clsx("absolute top-1 w-3.5 h-3.5 rounded-full transition-all duration-300 shadow", active ? "left-7 bg-saudi-green shadow-[0_0_10px_#006C35]" : "left-1 bg-gray-500")} />
        </div>
    </div>
)

const Slider = ({ label, value, onChange }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono text-gray-400">
            <span>{label}</span>
            <span>{value}%</span>
        </div>
        <input
            type="range" min="0" max="100" value={value} onChange={(e) => onChange(e.target.value)}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-saudi-green [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_10px_#006C35]"
        />
    </div>
)

export default function SystemConfig() {
    const [volume, setVolume] = useState(75);
    const [brightness, setBrightness] = useState(100);
    const [notifications, setNotifications] = useState(true);
    const [autoDefense, setAutoDefense] = useState(true);
    const [powerSaving, setPowerSaving] = useState(false);

    return (
        <div className="p-8 max-w-4xl mx-auto h-full overflow-y-auto custom-scrollbar pb-20">
            <header className="mb-8">
                <h1 className="text-3xl font-orbitron font-bold text-white tracking-widest flex items-center gap-3">
                    <Settings className="animate-spin-slow" /> SHIP SYSTEMS
                </h1>
                <p className="text-gray-500 font-mono text-sm mt-1">BRIDGE CONTROLS // COMMANDER ACCESS</p>
            </header>

            <ConfigSection title="SENSORY OUTPUT" icon={Monitor}>
                <Slider label="INTERFACE BRIGHTNESS" value={brightness} onChange={setBrightness} />
                <Slider label="SYSTEM VOLUME" value={volume} onChange={setVolume} />
                <Toggle label="HOLOGRAPHIC REDUCTION" active={powerSaving} onClick={() => setPowerSaving(!powerSaving)} />
            </ConfigSection>

            <ConfigSection title="DEFENSE MATRIX" icon={Shield}>
                <Toggle label="AUTOMATED DEFENSE RESPONSE" active={autoDefense} onClick={() => setAutoDefense(!autoDefense)} />
                <Toggle label="REAL-TIME THREAT ALERTS" active={notifications} onClick={() => setNotifications(!notifications)} />
                <Toggle label="BIOMETRIC RE-VERIFICATION" active={false} onClick={() => { }} />
            </ConfigSection>

            <ConfigSection title="WARP REACTION" icon={Gauge}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/60 p-4 rounded border border-saudi-green/10 text-center">
                        <div className="text-2xl font-bold text-saudi-green mb-1">60FPS</div>
                        <div className="text-xs text-gray-500 font-mono">RENDER TARGET</div>
                    </div>
                    <div className="bg-black/60 p-4 rounded border border-saudi-green/10 text-center">
                        <div className="text-2xl font-bold text-saudi-green mb-1">LOW</div>
                        <div className="text-xs text-gray-500 font-mono">LATENCY</div>
                    </div>
                </div>
            </ConfigSection>

            <div className="flex justify-end gap-4 mt-8">
                <button className="px-6 py-2 border border-alert-red text-alert-red font-mono text-sm hover:bg-alert-red/10 rounded transition-colors">
                    RESET DEFAULTS
                </button>
                <button className="px-6 py-2 bg-saudi-green text-black font-mono font-bold text-sm hover:bg-white hover:text-saudi-green transition-colors rounded shadow-[0_0_20px_rgba(0,108,53,0.4)]">
                    SAVE CONFIGURATION
                </button>
            </div>

        </div>
    );
}
