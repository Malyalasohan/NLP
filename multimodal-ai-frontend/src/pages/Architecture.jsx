import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';

function ArchitectureBox({ position, size, color, label, onClick }) {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
        }
    });

    return (
        <group position={position}>
            <mesh
                ref={meshRef}
                onClick={onClick}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                scale={hovered ? 1.1 : 1}
            >
                <boxGeometry args={size} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={hovered ? 0.5 : 0.2}
                    transparent
                    opacity={0.8}
                />
            </mesh>
            <Text
                position={[0, size[1] / 2 + 0.5, 0]}
                fontSize={0.3}
                color="#E8E8FF"
                anchorX="center"
                anchorY="middle"
            >
                {label}
            </Text>
        </group>
    );
}

function DataFlowParticles() {
    const particlesRef = useRef();

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
        }
    });

    const particleCount = 50;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        const t = i / particleCount;
        const x = -6 + t * 12;
        const y = Math.sin(t * Math.PI * 2) * 2;
        const z = 0;

        particles.push(
            <mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshBasicMaterial color="#00D4FF" />
            </mesh>
        );
    }

    return <group ref={particlesRef}>{particles}</group>;
}

export default function Architecture() {
    const [selectedComponent, setSelectedComponent] = useState(null);

    const components = [
        {
            id: 'encoder',
            label: 'CNN/ViT\nEncoder',
            position: [-6, 0, 0],
            size: [2, 3, 2],
            color: '#7B2FBE',
            description: 'Vision Transformer (ViT-B/16) extracts patch embeddings from the input image. Produces 197 tokens of 768 dimensions.',
        },
        {
            id: 'projection',
            label: 'Feature\nProjection',
            position: [-2, 0, 0],
            size: [1.5, 2.5, 1.5],
            color: '#9D4EDD',
            description: 'Linear projection layer maps visual features to decoder dimension space with LayerNorm and positional encoding.',
        },
        {
            id: 'decoder',
            label: 'Transformer\nDecoder',
            position: [2, 0, 0],
            size: [2, 3, 2],
            color: '#00D4FF',
            description: 'Multi-layer Transformer decoder with self-attention and cross-attention mechanisms. Generates caption tokens autoregressively.',
        },
        {
            id: 'output',
            label: 'Caption\nOutput',
            position: [6, 0, 0],
            size: [1.5, 2, 1.5],
            color: '#00FF88',
            description: 'Final linear layer projects decoder hidden states to vocabulary logits. Softmax produces token probabilities.',
        },
    ];

    return (
        <PageWrapper show3D={false}>
            <div className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-7xl mx-auto"
                >
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-space font-bold gradient-text mb-4">
                            Model Architecture
                        </h1>
                        <p className="text-xl text-dim-star">
                            Interactive 3D visualization of the encoder-decoder pipeline
                        </p>
                    </div>

                    {/* 3D Visualization */}
                    <GlassCard className="mb-8 p-0 overflow-hidden">
                        <div className="h-[500px] bg-gradient-to-b from-space-dark to-nebula">
                            <Canvas camera={{ position: [0, 3, 12], fov: 50 }}>
                                <ambientLight intensity={0.5} />
                                <pointLight position={[10, 10, 10]} intensity={1} />
                                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7B2FBE" />

                                {components.map((comp) => (
                                    <ArchitectureBox
                                        key={comp.id}
                                        position={comp.position}
                                        size={comp.size}
                                        color={comp.color}
                                        label={comp.label}
                                        onClick={() => setSelectedComponent(comp)}
                                    />
                                ))}

                                <DataFlowParticles />

                                <OrbitControls
                                    enableZoom={true}
                                    enablePan={true}
                                    minDistance={5}
                                    maxDistance={20}
                                />
                            </Canvas>
                        </div>

                        <div className="p-4 bg-card/60 backdrop-blur-sm border-t border-violet/20">
                            <p className="text-sm text-dim-star text-center">
                                🖱️ Click and drag to rotate • Scroll to zoom • Click boxes for details
                            </p>
                        </div>
                    </GlassCard>

                    {/* Component Details */}
                    {selectedComponent && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <GlassCard className="bg-gradient-to-r from-purple/10 to-cyan-glow/10">
                                <div className="flex items-start justify-between mb-4">
                                    <h3 className="text-2xl font-space font-bold text-star-white">
                                        {selectedComponent.label.replace('\n', ' ')}
                                    </h3>
                                    <button
                                        onClick={() => setSelectedComponent(null)}
                                        className="text-dim-star hover:text-star-white transition-colors"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <p className="text-dim-star leading-relaxed">
                                    {selectedComponent.description}
                                </p>
                            </GlassCard>
                        </motion.div>
                    )}

                    {/* Architecture Details */}
                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                        <GlassCard>
                            <h3 className="text-xl font-space font-semibold text-star-white mb-4 flex items-center gap-2">
                                <span className="text-2xl">⚙️</span>
                                Hyperparameters
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { label: 'd_model', value: '512', desc: 'Embedding dimension' },
                                    { label: 'N layers', value: '6', desc: 'Decoder layers' },
                                    { label: 'Heads', value: '8', desc: 'Attention heads' },
                                    { label: 'd_ff', value: '2048', desc: 'FFN hidden size' },
                                    { label: 'Dropout', value: '0.1', desc: 'Regularization' },
                                ].map((param, i) => (
                                    <div key={i} className="flex items-center justify-between py-2 border-b border-violet/10">
                                        <div>
                                            <span className="font-mono text-cyan-glow">{param.label}</span>
                                            <span className="text-xs text-dim-star ml-2">— {param.desc}</span>
                                        </div>
                                        <span className="font-mono font-bold text-star-white">{param.value}</span>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>

                        <GlassCard>
                            <h3 className="text-xl font-space font-semibold text-star-white mb-4 flex items-center gap-2">
                                <span className="text-2xl">🔄</span>
                                Data Flow
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { step: '1', text: 'Image (224×224×3) → ViT Encoder' },
                                    { step: '2', text: 'Patch Embeddings (197×768)' },
                                    { step: '3', text: 'Linear Projection (197×512)' },
                                    { step: '4', text: 'Cross-Attention with Caption Tokens' },
                                    { step: '5', text: 'Autoregressive Token Generation' },
                                    { step: '6', text: 'Vocabulary Logits → Softmax' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple to-cyan-glow flex items-center justify-center flex-shrink-0 font-mono font-bold text-sm">
                                            {item.step}
                                        </div>
                                        <p className="text-dim-star pt-1">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>
                    </div>
                </motion.div>
            </div>
        </PageWrapper>
    );
}
