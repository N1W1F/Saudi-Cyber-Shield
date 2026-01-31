import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import clsx from 'clsx';

// Mock historical data for the chart to start with
const INITIAL_DATA = Array.from({ length: 20 }, (_, i) => ({
    time: i,
    value: Math.floor(Math.random() * 50) + 10
}));

const ATTACK_DISTRIBUTION = [
    { subject: 'DDoS', A: 120, fullMark: 150 },
    { subject: 'SQLi', A: 98, fullMark: 150 },
    { subject: 'Malware', A: 86, fullMark: 150 },
    { subject: 'Phishing', A: 99, fullMark: 150 },
    { subject: 'XSS', A: 85, fullMark: 150 },
    { subject: 'Brute', A: 65, fullMark: 150 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-black/90 border border-saudi-green p-2 text-xs font-mono shadow-[0_0_10px_rgba(0,108,53,0.5)]">
                <p className="text-saudi-green">{`APS: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

export default function AnalyticsHolograms({ stats }) {
    // In a real app, 'data' would be stateful and appended to based on stats.aps
    // simplified here for display

    return (
        <div className="flex flex-col gap-4 h-full">
            {/* Attacks Per Second Line Chart */}
            <div className="flex-1 min-h-0 bg-black/40 border border-saudi-green/30 p-2 rounded relative group">
                <h4 className="text-[10px] text-saudi-accent/70 font-orbitron absolute top-2 left-2 z-10">ATTACK VECTOR VELOCITY</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={INITIAL_DATA}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#006C35" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#006C35" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="time" hide />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#90EE90"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                            isAnimationActive={true}
                        />
                    </AreaChart>
                </ResponsiveContainer>

                {/* Decorative Grid Lines */}
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,108,53,0.2)_1px,transparent_1px)] bg-[size:100%_20px]" />
            </div>

            {/* Threat Distribution Radar */}
            <div className="flex-1 min-h-0 bg-black/40 border border-saudi-green/30 p-2 rounded relative">
                <h4 className="text-[10px] text-saudi-accent/70 font-orbitron absolute top-2 left-2 z-10">THREAT SPECTRUM ANALYSIS</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={ATTACK_DISTRIBUTION}>
                        <PolarGrid stroke="#006C35" strokeOpacity={0.3} />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#90EE90', fontSize: 10, fontFamily: 'monospace' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                        <Radar
                            name="Threats"
                            dataKey="A"
                            stroke="#90EE90"
                            strokeWidth={2}
                            fill="#006C35"
                            fillOpacity={0.4}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
