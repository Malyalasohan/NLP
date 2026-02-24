import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import MetricBadge from '../components/ui/MetricBadge';
import { useState, useEffect } from 'react';

// Mock data
const comparisonData = [
    { metric: 'BLEU-1', greedy: 0.58, beam: 0.65 },
    { metric: 'BLEU-4', greedy: 0.23, beam: 0.31 },
    { metric: 'ROUGE-L', greedy: 0.42, beam: 0.48 },
    { metric: 'CIDEr', greedy: 0.71, beam: 0.82 },
];

const trainingData = [
    { epoch: 1, loss: 3.2 },
    { epoch: 2, loss: 2.8 },
    { epoch: 3, loss: 2.4 },
    { epoch: 4, loss: 2.1 },
    { epoch: 5, loss: 1.9 },
    { epoch: 6, loss: 1.7 },
    { epoch: 7, loss: 1.5 },
    { epoch: 8, loss: 1.4 },
];

const radarData = [
    { metric: 'BLEU-1', greedy: 58, beam: 65, fullMark: 100 },
    { metric: 'BLEU-4', greedy: 23, beam: 31, fullMark: 100 },
    { metric: 'ROUGE-L', greedy: 42, beam: 48, fullMark: 100 },
    { metric: 'CIDEr', greedy: 71, beam: 82, fullMark: 100 },
    { metric: 'METEOR', greedy: 35, beam: 41, fullMark: 100 },
];

function CountUpNumber({ value, duration = 1500 }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = value;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);

        return () => clearInterval(timer);
    }, [value, duration]);

    return <span>{count.toFixed(3)}</span>;
}

export default function Results() {
    const metrics = [
        { label: 'BLEU-1', value: 0.652, description: 'Unigram overlap' },
        { label: 'BLEU-4', value: 0.308, description: '4-gram fluency' },
        { label: 'ROUGE-L', value: 0.481, description: 'Sequence similarity' },
        { label: 'CIDEr', value: 0.823, description: 'Consensus score' },
    ];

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
                            Performance Metrics
                        </h1>
                        <p className="text-xl text-dim-star">
                            BLEU & ROUGE evaluation • Greedy vs Beam Search comparison
                        </p>
                    </div>

                    {/* KPI Cards */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.1,
                                },
                            },
                        }}
                    >
                        {metrics.map((metric, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                <GlassCard className="text-center">
                                    <div className="text-sm text-dim-star uppercase tracking-wider mb-2">
                                        {metric.label}
                                    </div>
                                    <div className="text-4xl font-mono font-bold text-cyan-glow mb-2">
                                        <CountUpNumber value={metric.value} />
                                    </div>
                                    <div className="text-xs text-dim-star">
                                        {metric.description}
                                    </div>
                                    <div className="mt-3">
                                        <MetricBadge score={metric.value} label="Beam Search" />
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Charts */}
                    <div className="grid lg:grid-cols-2 gap-8 mb-8">
                        {/* Bar Chart */}
                        <GlassCard>
                            <h3 className="text-xl font-space font-semibold text-star-white mb-6">
                                Greedy vs Beam Search
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={comparisonData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#2A2A50" />
                                    <XAxis dataKey="metric" stroke="#AAAACC" />
                                    <YAxis stroke="#AAAACC" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#1A1A35',
                                            border: '1px solid #9D4EDD',
                                            borderRadius: '8px',
                                            color: '#E8E8FF',
                                        }}
                                    />
                                    <Legend />
                                    <Bar dataKey="greedy" fill="#9D4EDD" name="Greedy" radius={[8, 8, 0, 0]} />
                                    <Bar dataKey="beam" fill="#00D4FF" name="Beam Search" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </GlassCard>

                        {/* Line Chart */}
                        <GlassCard>
                            <h3 className="text-xl font-space font-semibold text-star-white mb-6">
                                Training Loss Curve
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={trainingData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#2A2A50" />
                                    <XAxis dataKey="epoch" stroke="#AAAACC" label={{ value: 'Epoch', position: 'insideBottom', offset: -5, fill: '#AAAACC' }} />
                                    <YAxis stroke="#AAAACC" label={{ value: 'Loss', angle: -90, position: 'insideLeft', fill: '#AAAACC' }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#1A1A35',
                                            border: '1px solid #00D4FF',
                                            borderRadius: '8px',
                                            color: '#E8E8FF',
                                        }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="loss"
                                        stroke="#00D4FF"
                                        strokeWidth={3}
                                        dot={{ fill: '#00D4FF', r: 5 }}
                                        activeDot={{ r: 8, fill: '#FF2D78' }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </GlassCard>
                    </div>

                    {/* Radar Chart */}
                    <GlassCard>
                        <h3 className="text-xl font-space font-semibold text-star-white mb-6 text-center">
                            Multi-Metric Comparison
                        </h3>
                        <ResponsiveContainer width="100%" height={400}>
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="#2A2A50" />
                                <PolarAngleAxis dataKey="metric" stroke="#AAAACC" />
                                <PolarRadiusAxis stroke="#AAAACC" />
                                <Radar name="Greedy" dataKey="greedy" stroke="#9D4EDD" fill="#9D4EDD" fillOpacity={0.3} />
                                <Radar name="Beam Search" dataKey="beam" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.3} />
                                <Legend />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1A1A35',
                                        border: '1px solid #7B2FBE',
                                        borderRadius: '8px',
                                        color: '#E8E8FF',
                                    }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </GlassCard>

                    {/* Summary */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8"
                    >
                        <GlassCard className="bg-gradient-to-r from-purple/10 to-cyan-glow/10">
                            <h4 className="font-space font-semibold text-star-white mb-3 flex items-center gap-2">
                                <span className="text-2xl">📊</span>
                                Key Findings
                            </h4>
                            <ul className="space-y-2 text-dim-star">
                                <li className="flex items-start gap-2">
                                    <span className="text-matrix mt-1">✓</span>
                                    <span>Beam search outperforms greedy decoding by <span className="text-cyan-glow font-semibold">3-8 BLEU points</span> across all metrics</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-matrix mt-1">✓</span>
                                    <span>Training loss converged to <span className="text-cyan-glow font-semibold">1.4</span> after 8 epochs with Adam optimizer</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-matrix mt-1">✓</span>
                                    <span>CIDEr score of <span className="text-cyan-glow font-semibold">0.823</span> indicates strong alignment with human judgments</span>
                                </li>
                            </ul>
                        </GlassCard>
                    </motion.div>
                </motion.div>
            </div>
        </PageWrapper>
    );
}
