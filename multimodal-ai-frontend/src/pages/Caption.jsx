import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import UploadZone from '../components/caption/UploadZone';
import DecoderToggle from '../components/caption/DecoderToggle';
import TypewriterText from '../components/caption/TypewriterText';
import OrbitalLoader from '../components/ui/OrbitalLoader';

export default function Caption() {
    const [image, setImage] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [mode, setMode] = useState('greedy');
    const [beamWidth, setBeamWidth] = useState(3);
    const [loading, setLoading] = useState(false);
    const [caption, setCaption] = useState('');

    const handleImageUpload = (imageData, file) => {
        setImage(imageData);
        setImageFile(file);
        setCaption('');
    };

    const handleGenerate = async () => {
        setLoading(true);
        setCaption('');

        // Simulate API call (replace with actual API call)
        setTimeout(() => {
            const mockCaptions = [
                'A person standing on a beach watching the sunset over the ocean.',
                'A fluffy cat sitting on a windowsill looking outside at the garden.',
                'A group of friends enjoying a picnic in a sunny park.',
                'A vintage car parked on a cobblestone street in an old European town.',
                'A colorful hot air balloon floating above a mountain landscape.',
            ];

            const randomCaption = mockCaptions[Math.floor(Math.random() * mockCaptions.length)];
            setCaption(randomCaption);
            setLoading(false);
        }, 2000);
    };

    return (
        <PageWrapper>
            <div className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-5xl mx-auto"
                >
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-space font-bold gradient-text mb-4">
                            Generate Caption
                        </h1>
                        <p className="text-xl text-dim-star">
                            Upload an image and let AI describe what it sees
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Left: Upload & Controls */}
                        <div className="space-y-6">
                            <GlassCard>
                                <h3 className="text-xl font-space font-semibold text-star-white mb-4">
                                    Upload Image
                                </h3>

                                {!image ? (
                                    <UploadZone onImageUpload={handleImageUpload} />
                                ) : (
                                    <motion.div
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="relative"
                                    >
                                        <img
                                            src={image}
                                            alt="Uploaded"
                                            className="w-full rounded-lg border-2 border-violet/30"
                                        />
                                        <button
                                            onClick={() => {
                                                setImage(null);
                                                setImageFile(null);
                                                setCaption('');
                                            }}
                                            className="absolute top-2 right-2 bg-pink-hot/80 hover:bg-pink-hot text-white p-2 rounded-lg backdrop-blur-sm transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </motion.div>
                                )}
                            </GlassCard>

                            <GlassCard>
                                <h3 className="text-xl font-space font-semibold text-star-white mb-4">
                                    Decoding Strategy
                                </h3>
                                <DecoderToggle
                                    mode={mode}
                                    onModeChange={setMode}
                                    beamWidth={beamWidth}
                                    onBeamWidthChange={setBeamWidth}
                                />
                            </GlassCard>

                            <NeonButton
                                onClick={handleGenerate}
                                disabled={!image || loading}
                                className="w-full disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Generating...' : 'Generate Caption'}
                            </NeonButton>
                        </div>

                        {/* Right: Results */}
                        <div className="space-y-6">
                            <GlassCard className="min-h-[400px] flex flex-col">
                                <h3 className="text-xl font-space font-semibold text-star-white mb-4">
                                    Generated Caption
                                </h3>

                                <div className="flex-1 flex items-center justify-center">
                                    <AnimatePresence mode="wait">
                                        {loading ? (
                                            <motion.div
                                                key="loading"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                            >
                                                <OrbitalLoader />
                                            </motion.div>
                                        ) : caption ? (
                                            <motion.div
                                                key="caption"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -20 }}
                                                className="w-full"
                                            >
                                                <div className="bg-nebula/50 rounded-lg p-6 border border-cyan-glow/20">
                                                    <TypewriterText text={caption} speed={30} />
                                                </div>

                                                <div className="mt-4 flex items-center justify-between text-sm">
                                                    <span className="text-dim-star">
                                                        Mode: <span className="text-cyan-glow font-semibold">{mode === 'greedy' ? 'Greedy' : `Beam (width=${beamWidth})`}</span>
                                                    </span>
                                                    <button className="text-violet hover:text-cyan-glow transition-colors">
                                                        Copy
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="empty"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="text-center"
                                            >
                                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple/20 to-cyan-glow/20 flex items-center justify-center">
                                                    <svg className="w-12 h-12 text-dim-star" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                                <p className="text-dim-star">
                                                    Upload an image and click generate to see the caption
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </GlassCard>

                            {/* Info card */}
                            <GlassCard className="bg-purple/10">
                                <h4 className="font-space font-semibold text-star-white mb-2 flex items-center gap-2">
                                    <span className="text-cyan-glow">ℹ️</span>
                                    How it works
                                </h4>
                                <p className="text-sm text-dim-star leading-relaxed">
                                    The model uses a Vision Transformer to extract image features, then a Transformer decoder
                                    generates natural language descriptions token-by-token. {mode === 'greedy' ? 'Greedy decoding selects the most probable token at each step.' : `Beam search explores ${beamWidth} candidate sequences simultaneously for better quality.`}
                                </p>
                            </GlassCard>
                        </div>
                    </div>
                </motion.div>
            </div>
        </PageWrapper>
    );
}
