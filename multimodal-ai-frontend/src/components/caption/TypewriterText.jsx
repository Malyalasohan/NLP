import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function TypewriterText({ text, speed = 30 }) {
    const [displayedText, setDisplayedText] = useState('');
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        setDisplayedText('');
        let currentIndex = 0;

        const interval = setInterval(() => {
            if (currentIndex < text.length) {
                setDisplayedText(text.substring(0, currentIndex + 1));
                currentIndex++;
            } else {
                clearInterval(interval);
                setShowCursor(false);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <div className="font-body text-lg text-star-white">
            {displayedText}
            {showCursor && <span className="typewriter-cursor" />}
        </div>
    );
}
