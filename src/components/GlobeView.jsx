import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MapControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// KSA Coordinates (Approx)
const KSA_LAT = 23.8859;
const KSA_LON = 45.0792;

// Convert Lat/Lon to Vector3
const latLonToVector3 = (lat, lon, radius) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = (radius * Math.sin(phi) * Math.sin(theta));
    const y = (radius * Math.cos(phi));
    return new THREE.Vector3(x, y, z);
};

// Curve component representing an attack vector
const AttackArc = ({ start, end, onHit }) => {
    const curve = useMemo(() => {
        // Control point for the curve (midpoint projected outwards)
        const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        const dist = start.distanceTo(end);
        mid.normalize().multiplyScalar(dist * 1.5 + 5); // Heighten the arc
        return new THREE.QuadraticBezierCurve3(start, mid, end);
    }, [start, end]);

    const points = useMemo(() => curve.getPoints(50), [curve]);
    const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

    const materialRef = useRef();

    // Animate the "packet" traveling along the curve
    const [progress, setProgress] = useState(0);

    useFrame((state, delta) => {
        setProgress(prev => {
            const next = prev + delta * 1.5; // speed
            if (next >= 1) {
                onHit(); // Trigger shield pulse
                return 0; // Reset or destroy
            }
            return next;
        });

        // Animate opacity or dash offset if we used LineDashedMaterial, 
        // but here we can just move a specialized mesh along the path or partial rendering
    });

    return (
        <>
            <line geometry={geometry}>
                <lineBasicMaterial attach="material" color="#ff4500" linewidth={1} opacity={0.3} transparent />
            </line>
            {/* The moving packet */}
            <mesh position={curve.getPoint(progress)}>
                <sphereGeometry args={[0.08, 8, 8]} />
                <meshBasicMaterial color="#ff4500" />
            </mesh>
        </>
    );
};

const ShieldPulse = ({ position, active }) => {
    const mesh = useRef();
    const [scale, setScale] = useState(0);
    const [opacity, setOpacity] = useState(1);

    useFrame((state, delta) => {
        if (active) {
            if (scale < 2) {
                setScale(prev => prev + delta * 3);
                setOpacity(prev => 1 - (prev / 2));
            } else {
                setScale(0); // Reset for recurring effect or just hide
                setOpacity(1);
            }
        }
    });

    return (
        <mesh ref={mesh} position={position} scale={[scale, scale, scale]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.5, 0.6, 32]} />
            <meshBasicMaterial color="#006C35" transparent opacity={opacity} side={THREE.DoubleSide} />
        </mesh>
    );
};

const Globe = () => {
    const ksaPos = useMemo(() => latLonToVector3(KSA_LAT, KSA_LON, 4), []);
    const [hits, setHits] = useState(0);

    // Generate random attack start points
    const attackOrigins = useMemo(() => {
        return Array.from({ length: 8 }, () => {
            const lat = (Math.random() * 180) - 90;
            const lon = (Math.random() * 360) - 180;
            return latLonToVector3(lat, lon, 4);
        });
    }, []);

    const handleHit = () => {
        // Trigger pulse logic
        // Simplified: Just letting the pulse component animate constantly for demo or triggered by state key
    };

    return (
        <group>
            {/* Earth Wireframe */}
            <mesh>
                <sphereGeometry args={[4, 32, 32]} />
                <meshBasicMaterial color="#222" wireframe transparent opacity={0.3} />
            </mesh>

            {/* Inner Black Sphere to block background stars */}
            <mesh>
                <sphereGeometry args={[3.95, 32, 32]} />
                <meshBasicMaterial color="#050505" />
            </mesh>

            {/* KSA Marker */}
            <mesh position={ksaPos}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshBasicMaterial color="#006C35" toneMapped={false} />
            </mesh>

            {/* Pulse Effect at KSA */}
            <ShieldPulse position={ksaPos} active={true} />

            {/* Attack Vectors */}
            {attackOrigins.map((start, i) => (
                <AttackArc key={i} start={start} end={ksaPos} onHit={handleHit} />
            ))}
        </group>
    );
};

export default function GlobeView() {
    return (
        <div className="w-full h-full bg-void-black relative overflow-hidden rounded-lg box-glow">
            <div className="absolute top-4 left-4 z-10">
                <h3 className="text-saudi-green font-orbitron font-bold tracking-widest text-lg">GLOBAL SENTINEL</h3>
                <p className="text-saudi-accent text-xs">VIRTUAL THREAT LANDSCAPE // ONLINE</p>
            </div>

            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <fog attach="fog" args={['#050505', 5, 20]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#90EE90" />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <Globe />

                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minDistance={6}
                    maxDistance={15}
                    autoRotate
                    autoRotateSpeed={0.8}
                />
            </Canvas>
        </div>
    );
}
