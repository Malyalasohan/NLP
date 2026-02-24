import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function NeonButton({ children, className, variant = 'primary', ...props }) {
    const variants = {
        primary: 'neon-button',
        secondary: 'bg-card border-2 border-violet text-star-white hover:bg-violet/20',
        outline: 'border-2 border-cyan-glow text-cyan-glow hover:bg-cyan-glow/10',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={clsx(
                'px-6 py-3 rounded-lg font-semibold transition-all duration-300',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
