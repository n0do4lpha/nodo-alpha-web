import { useEffect, useState, useRef } from 'react';
import type { ElementType } from 'react';

interface TextRevealProps {
    children: string;
    className?: string;
    as?: ElementType;
}

/**
 * TextReveal Component
 * Animates text with a "decoding" scramble effect when language changes
 * Shows text immediately on initial render, only animates on subsequent changes
 */
const TextReveal = ({ children, className = '', as: Component = 'span' }: TextRevealProps) => {
    const [displayText, setDisplayText] = useState(children);
    const isFirstRender = useRef(true);

    useEffect(() => {
        // Skip animation on first render - just show the text
        if (isFirstRender.current) {
            isFirstRender.current = false;
            setDisplayText(children);
            return;
        }

        // Language/content changed - trigger typewriter animation
        let i = 0;
        setDisplayText(''); // Start empty

        const interval = window.setInterval(() => {
            // Check based on 1-indexed length to end correctly
            if (i > children.length) {
                clearInterval(interval);
                setDisplayText(children); // Ensure consistency
                return;
            }

            setDisplayText(children.substring(0, i));
            i++;
        }, 20); // Faster speed (20ms) for smoother feel across long texts

        return () => clearInterval(interval);
    }, [children]);

    return (
        <Component
            className={`${className} transition-opacity duration-300 inline-grid`} // Inline-grid allows stacking
            style={{ position: 'relative' }} // ensure relative context
            aria-live="polite"
            aria-atomic="true"
        >
            {/* Ghost text to reserve space - invisible but takes up flow */}
            <span className="invisible row-start-1 col-start-1" aria-hidden="true">{children}</span>

            {/* Animated text overlay - absolutely positioned or grid stacked */}
            <span className="row-start-1 col-start-1">
                {displayText}
            </span>
        </Component>
    );
};

export default TextReveal;
