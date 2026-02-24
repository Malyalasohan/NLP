import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function Navbar() {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/caption', label: 'Caption' },
        { path: '/results', label: 'Metrics' },
        { path: '/gallery', label: 'Gallery' },
        { path: '/architecture', label: 'Architecture' },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 rounded-2xl"
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple to-cyan-glow flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="text-2xl">🧠</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-space font-bold gradient-text">
                                Multimodal AI
                            </h1>
                            <p className="text-xs text-dim-star">Image Captioning Engine</p>
                        </div>
                    </Link>

                    {/* Nav links */}
                    <div className="flex items-center gap-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    'px-4 py-2 rounded-lg font-space text-sm font-medium transition-all duration-300 relative',
                                    location.pathname === item.path
                                        ? 'text-cyan-glow'
                                        : 'text-dim-star hover:text-star-white'
                                )}
                            >
                                {item.label}
                                {location.pathname === item.path && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-cyan-glow/10 border border-cyan-glow/30 rounded-lg -z-10"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}
