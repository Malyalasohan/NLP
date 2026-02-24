import { motion } from 'framer-motion';

export default function OrbitalLoader() {
    const rings = [
        { size: 60, color: '#00D4FF', duration: 1.5 },
        { size: 80, color: '#9D4EDD', duration: 2 },
        { size: 100, color: '#FF2D78', duration: 2.5 },
    ];

    return (
        <div className="relative w-32 h-32 flex items-center justify-center">
            {rings.map((ring, index) => (
                <motion.div
                    key={index}
                    className="absolute rounded-full border-2"
                    style={{
                        width: ring.size,
                        height: ring.size,
                        borderColor: ring.color,
                        borderTopColor: 'transparent',
                        boxShadow: `0 0 20px ${ring.color}40`,
                    }}
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: ring.duration,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
            ))}
            <div className="absolute w-4 h-4 bg-cyan-glow rounded-full animate-pulse"
                style={{ boxShadow: '0 0 20px #00D4FF' }} />
        </div>
    );
}
