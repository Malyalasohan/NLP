import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function GlassCard({ children, className, hover = true, ...props }) {
    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={hover ? { scale: 1.02, boxShadow: '0 4px 20px rgba(157, 78, 221, 0.4)' } : {}}
            className={clsx('glass-card p-6', className)}
            {...props}
        >
            {children}
        </motion.div>
    );
}
