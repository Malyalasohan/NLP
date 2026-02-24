/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'space-black': '#0A0A0F',
                'space-dark': '#0D0D1A',
                'nebula': '#12122A',
                'card': '#1A1A35',
                'purple': '#7B2FBE',
                'violet': '#9D4EDD',
                'cyan-glow': '#00D4FF',
                'pink-hot': '#FF2D78',
                'matrix': '#00FF88',
                'star-white': '#E8E8FF',
                'dim-star': '#AAAACC',
                'dark-nebula': '#2A2A50',
            },
            fontFamily: {
                'space': ['"Space Grotesk"', 'sans-serif'],
                'body': ['Inter', 'sans-serif'],
                'mono': ['"JetBrains Mono"', 'monospace'],
            },
            boxShadow: {
                'neon-purple': '0 0 24px rgba(123, 47, 190, 0.6)',
                'neon-cyan': '0 0 24px rgba(0, 212, 255, 0.6)',
                'neon-pink': '0 0 24px rgba(255, 45, 120, 0.6)',
                'glow-purple': '0 4px 20px rgba(157, 78, 221, 0.4)',
            },
            backdropBlur: {
                'glass': '16px',
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(123, 47, 190, 0.6)' },
                    '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(123, 47, 190, 0.9)' },
                },
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
