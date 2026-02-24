import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useNavigate } from 'react-router-dom';
import NeuralOrb from '../components/3d/NeuralOrb';
import NeonButton from '../components/ui/NeonButton';
import PageWrapper from '../components/layout/PageWrapper';

export default function Hero() {
    const navigate = useNavigate();

    return (
        <PageWrapper>
            <div className="container mx-auto px-6 min-h-screen flex items-center justify-center">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="text-6xl lg:text-7xl font-space font-bold leading-tight mb-4">
                                <span className="gradient-text text-shadow-glow">
                                    Multimodal AI
                                </span>
                            </h1>
                            <h2 className="text-4xl lg:text-5xl font-space font-semibold text-star-white">
                                Image Captioning
                            </h2>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-dim-star leading-relaxed"
                        >
                            See the world through the eyes of{' '}
                            <span className="text-cyan-glow font-semibold">neural intelligence</span>.
                            Transform images into natural language using state-of-the-art
                            Vision Transformers and decoder architectures.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex gap-4"
                        >
                            <NeonButton onClick={() => navigate('/caption')}>
                                Upload an Image
                            </NeonButton>
                            <NeonButton variant="outline" onClick={() => navigate('/architecture')}>
                                Explore Architecture
                            </NeonButton>
                        </motion.div>

                        {/* Feature pills */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-3 pt-4"
                        >
                            {['CNN / ViT Encoder', 'Transformer Decoder', 'BLEU & ROUGE', 'Beam Search'].map((feature, index) => (
                                <div
                                    key={index}
                                    className="px-4 py-2 rounded-full bg-card/60 border border-violet/30 text-sm text-dim-star backdrop-blur-sm"
                                >
                                    {feature}
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right: 3D Neural Orb */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="h-[500px] relative"
                    >
                        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} intensity={1} />
                            <NeuralOrb />
                        </Canvas>

                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-radial from-purple/20 via-transparent to-transparent blur-3xl -z-10" />
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-6 h-10 border-2 border-violet/50 rounded-full flex justify-center pt-2"
                    >
                        <div className="w-1 h-2 bg-cyan-glow rounded-full" />
                    </motion.div>
                </motion.div>
            </div>
        </PageWrapper>
    );
}
