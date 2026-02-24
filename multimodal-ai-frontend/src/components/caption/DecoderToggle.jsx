import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function DecoderToggle({ mode, onModeChange, beamWidth, onBeamWidthChange }) {
    return (
        <div className="space-y-4">
            {/* Mode selector */}
            <div className="flex gap-4">
                <button
                    onClick={() => onModeChange('greedy')}
                    className={clsx(
                        'flex-1 py-3 px-6 rounded-lg font-space font-semibold transition-all duration-300',
                        mode === 'greedy'
                            ? 'bg-gradient-to-r from-purple to-violet text-star-white shadow-neon-purple'
                            : 'bg-card border border-violet/30 text-dim-star hover:border-violet'
                    )}
                >
                    Greedy Decoding
                </button>

                <button
                    onClick={() => onModeChange('beam')}
                    className={clsx(
                        'flex-1 py-3 px-6 rounded-lg font-space font-semibold transition-all duration-300',
                        mode === 'beam'
                            ? 'bg-gradient-to-r from-cyan-glow to-purple text-star-white shadow-neon-cyan'
                            : 'bg-card border border-violet/30 text-dim-star hover:border-violet'
                    )}
                >
                    Beam Search
                </button>
            </div>

            {/* Beam width slider (only show for beam search) */}
            {mode === 'beam' && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="glass-card p-4"
                >
                    <label className="block text-sm font-space text-dim-star mb-2">
                        Beam Width: <span className="text-cyan-glow font-bold">{beamWidth}</span>
                    </label>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={beamWidth}
                        onChange={(e) => onBeamWidthChange(parseInt(e.target.value))}
                        className="w-full h-2 bg-nebula rounded-lg appearance-none cursor-pointer
                     [&::-webkit-slider-thumb]:appearance-none
                     [&::-webkit-slider-thumb]:w-4
                     [&::-webkit-slider-thumb]:h-4
                     [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:bg-cyan-glow
                     [&::-webkit-slider-thumb]:shadow-neon-cyan
                     [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-dim-star mt-1">
                        <span>Faster</span>
                        <span>Better Quality</span>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
