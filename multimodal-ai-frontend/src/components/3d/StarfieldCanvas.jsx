import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function StarfieldCanvas() {
    const pointsRef = useRef();

    // Generate 3000 random star positions
    const particles = useMemo(() => {
        const positions = new Float32Array(3000 * 3);
        const colors = new Float32Array(3000 * 3);

        for (let i = 0; i < 3000; i++) {
            const i3 = i * 3;

            // Random positions in a sphere
            const radius = Math.random() * 50 + 25;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(Math.random() * 2 - 1);

            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = radius * Math.cos(phi);

            // Random colors (purple, cyan, white variations)
            const colorChoice = Math.random();
            if (colorChoice < 0.33) {
                // Purple stars
                colors[i3] = 0.48 + Math.random() * 0.2;     // R
                colors[i3 + 1] = 0.18 + Math.random() * 0.1; // G
                colors[i3 + 2] = 0.75 + Math.random() * 0.25; // B
            } else if (colorChoice < 0.66) {
                // Cyan stars
                colors[i3] = 0 + Math.random() * 0.2;
                colors[i3 + 1] = 0.83 + Math.random() * 0.17;
                colors[i3 + 2] = 1.0;
            } else {
                // White stars
                colors[i3] = 0.91 + Math.random() * 0.09;
                colors[i3 + 1] = 0.91 + Math.random() * 0.09;
                colors[i3 + 2] = 1.0;
            }
        }

        return { positions, colors };
    }, []);

    // Slow rotation animation
    useFrame((state, delta) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y += delta * 0.02;
            pointsRef.current.rotation.x += delta * 0.01;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.positions.length / 3}
                    array={particles.positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={particles.colors.length / 3}
                    array={particles.colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.15}
                vertexColors
                transparent
                opacity={0.8}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}
