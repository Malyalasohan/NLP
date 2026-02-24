import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NeuralOrb() {
    const groupRef = useRef();
    const linesRef = useRef();

    // Generate neural network nodes
    const nodes = useMemo(() => {
        const nodePositions = [];
        const nodeCount = 20;

        for (let i = 0; i < nodeCount; i++) {
            const phi = Math.acos(-1 + (2 * i) / nodeCount);
            const theta = Math.sqrt(nodeCount * Math.PI) * phi;

            const x = 3 * Math.cos(theta) * Math.sin(phi);
            const y = 3 * Math.sin(theta) * Math.sin(phi);
            const z = 3 * Math.cos(phi);

            nodePositions.push(new THREE.Vector3(x, y, z));
        }

        return nodePositions;
    }, []);

    // Generate connections between nearby nodes
    const connections = useMemo(() => {
        const lines = [];
        const maxDistance = 4;

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const distance = nodes[i].distanceTo(nodes[j]);
                if (distance < maxDistance) {
                    lines.push([nodes[i], nodes[j]]);
                }
            }
        }

        return lines;
    }, [nodes]);

    // Animate rotation
    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.3;
            groupRef.current.rotation.x += delta * 0.15;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Neural nodes */}
            {nodes.map((position, index) => (
                <mesh key={index} position={position}>
                    <sphereGeometry args={[0.15, 16, 16]} />
                    <meshStandardMaterial
                        color="#00D4FF"
                        emissive="#00D4FF"
                        emissiveIntensity={2}
                        toneMapped={false}
                    />
                    {/* Glow effect */}
                    <pointLight color="#00D4FF" intensity={2} distance={2} />
                </mesh>
            ))}

            {/* Connection lines */}
            {connections.map((connection, index) => {
                const points = connection;
                const geometry = new THREE.BufferGeometry().setFromPoints(points);

                return (
                    <line key={`line-${index}`} geometry={geometry}>
                        <lineBasicMaterial
                            color="#7B2FBE"
                            transparent
                            opacity={0.4}
                            linewidth={2}
                        />
                    </line>
                );
            })}

            {/* Ambient glow sphere */}
            <mesh>
                <sphereGeometry args={[3.5, 32, 32]} />
                <meshBasicMaterial
                    color="#7B2FBE"
                    transparent
                    opacity={0.05}
                    side={THREE.BackSide}
                />
            </mesh>
        </group>
    );
}
