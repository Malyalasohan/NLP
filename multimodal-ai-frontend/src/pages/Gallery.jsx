import { motion } from 'framer-motion';
import { useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import MetricBadge from '../components/ui/MetricBadge';

// Mock gallery data
const galleryItems = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        caption: 'A person standing on a mountain peak overlooking a vast landscape of clouds and mountains.',
        mode: 'beam',
        bleu: 0.72,
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
        caption: 'A fluffy orange cat sitting on a wooden floor looking at the camera.',
        mode: 'greedy',
        bleu: 0.58,
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400',
        caption: 'A modern cityscape with tall buildings illuminated at night under a purple sky.',
        mode: 'beam',
        bleu: 0.81,
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400',
        caption: 'A serene lake surrounded by pine trees with mountains in the background.',
        mode: 'beam',
        bleu: 0.76,
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400',
        caption: 'A gourmet burger with lettuce, tomato, and cheese on a wooden board.',
        mode: 'greedy',
        bleu: 0.62,
    },
    {
        id: 6,
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400',
        caption: 'A person running on a beach during sunset with waves in the background.',
        mode: 'beam',
        bleu: 0.79,
    },
];

export default function Gallery() {
    const [filter, setFilter] = useState('all');

    const filteredItems = galleryItems.filter(item =>
        filter === 'all' ? true : item.mode === filter
    );

    return (
        <PageWrapper>
            <div className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-7xl mx-auto"
                >
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-space font-bold gradient-text mb-4">
                            Caption Gallery
                        </h1>
                        <p className="text-xl text-dim-star">
                            Explore generated captions from our multimodal AI model
                        </p>
                    </div>

                    {/* Filter tabs */}
                    <div className="flex justify-center gap-4 mb-12">
                        {['all', 'greedy', 'beam'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setFilter(tab)}
                                className={`px-6 py-3 rounded-lg font-space font-semibold transition-all duration-300 ${filter === tab
                                        ? 'bg-gradient-to-r from-purple to-violet text-star-white shadow-neon-purple'
                                        : 'bg-card border border-violet/30 text-dim-star hover:border-violet'
                                    }`}
                            >
                                {tab === 'all' ? 'All' : tab === 'greedy' ? 'Greedy' : 'Beam Search'}
                            </button>
                        ))}
                    </div>

                    {/* Gallery grid */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        layout
                    >
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <GlassCard className="overflow-hidden p-0 group">
                                    {/* Image */}
                                    <div className="relative overflow-hidden aspect-video">
                                        <img
                                            src={item.image}
                                            alt={item.caption}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute top-2 right-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.mode === 'beam'
                                                    ? 'bg-cyan-glow/80 text-space-black'
                                                    : 'bg-violet/80 text-star-white'
                                                }`}>
                                                {item.mode === 'beam' ? 'Beam' : 'Greedy'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Caption */}
                                    <div className="p-4">
                                        <p className="text-star-white mb-3 leading-relaxed">
                                            {item.caption}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <MetricBadge score={item.bleu} label="BLEU-4" />
                                            <button className="text-sm text-cyan-glow hover:text-violet transition-colors">
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        <GlassCard className="text-center">
                            <div className="text-4xl font-mono font-bold text-cyan-glow mb-2">
                                {galleryItems.length}
                            </div>
                            <div className="text-sm text-dim-star">Total Captions</div>
                        </GlassCard>
                        <GlassCard className="text-center">
                            <div className="text-4xl font-mono font-bold text-violet mb-2">
                                {(galleryItems.reduce((sum, item) => sum + item.bleu, 0) / galleryItems.length).toFixed(2)}
                            </div>
                            <div className="text-sm text-dim-star">Average BLEU Score</div>
                        </GlassCard>
                        <GlassCard className="text-center">
                            <div className="text-4xl font-mono font-bold text-matrix mb-2">
                                {galleryItems.filter(item => item.mode === 'beam').length}
                            </div>
                            <div className="text-sm text-dim-star">Beam Search Results</div>
                        </GlassCard>
                    </motion.div>
                </motion.div>
            </div>
        </PageWrapper>
    );
}
