import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const SimulationContext = createContext();

const ATTACK_TYPES = [
    'SQL Injection', 'DDoS', 'XSS', 'Brute Force', 'Malware Payload', 'Ransomware', 'Port Scan', 'Man-in-the-Middle'
];

const generateRandomIP = () => {
    return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
};

export const SimulationProvider = ({ children }) => {
    const [threats, setThreats] = useState([]);
    const [stats, setStats] = useState({
        aps: 0, // Attacks Per Second
        totalBlocked: 14205,
        activeThreats: 0,
        systemIntegrity: 100,
    });

    const generateThreat = useCallback(() => {
        const isSafetyCheck = Math.random() > 0.7;
        const newThreat = {
            id: Date.now() + Math.random(),
            ip: generateRandomIP(),
            type: isSafetyCheck ? 'Ping Check' : ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)],
            status: isSafetyCheck ? 'CLEAN' : (Math.random() > 0.2 ? 'BLOCKED' : 'FLAGGED'),
            timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 }),
            severity: isSafetyCheck ? 'low' : (Math.random() > 0.5 ? 'high' : 'medium'),
        };

        setThreats(prev => [newThreat, ...prev].slice(0, 50)); // Keep last 50 for more history

        // Update stats logic
        setStats(prev => ({
            ...prev,
            aps: Math.floor(Math.random() * 50) + 10,
            totalBlocked: prev.totalBlocked + (newThreat.status === 'BLOCKED' ? 1 : 0),
            activeThreats: prev.activeThreats + (newThreat.status === 'FLAGGED' ? 1 : 0),
            systemIntegrity: Math.max(90, 100 - (prev.activeThreats * 0.1)),
        }));

    }, []);

    useEffect(() => {
        const interval = setInterval(generateThreat, 800);
        return () => clearInterval(interval);
    }, [generateThreat]);

    return (
        <SimulationContext.Provider value={{ threats, stats }}>
            {children}
        </SimulationContext.Provider>
    );
};

export const useSimulation = () => useContext(SimulationContext);
