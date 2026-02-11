import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const [isVisible, setIsVisible] = useState(false);

    // Smooth out the progress value
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map progress to circle circumference
    // circumference = 2 * PI * r // r=18 => ~113
    const circumference = 113;
    const strokeDashoffset = useTransform(scaleX, [0, 1], [circumference, 0]);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <motion.div
            className="fixed bottom-8 right-8 z-50 pointer-events-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{
                opacity: isVisible ? 1 : 0,
                y: isVisible ? 0 : 20,
                pointerEvents: isVisible ? 'auto' : 'none'
            }}
            transition={{ duration: 0.3 }}
        >
            <button
                onClick={scrollToTop}
                className="group relative w-14 h-14 flex items-center justify-center bg-white dark:bg-zinc-900 rounded-full shadow-2xl border border-black/5 dark:border-white/10 backdrop-blur-sm transition-transform hover:scale-105"
                aria-label="Back to top"
            >
                {/* Progress Circle SVG */}
                <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 48 48">
                    {/* Track */}
                    <circle
                        cx="24"
                        cy="24"
                        r="18"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        className="text-black/5 dark:text-white/5"
                    />
                    {/* Indicator */}
                    <motion.circle
                        cx="24"
                        cy="24"
                        r="18"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        className="text-mistral"
                        style={{
                            strokeDasharray: circumference,
                            strokeDashoffset
                        }}
                    />
                </svg>

                {/* Arrow Icon */}
                <ArrowUp
                    className="w-5 h-5 text-black dark:text-white transition-transform duration-300 group-hover:-translate-y-1"
                />
            </button>
        </motion.div>
    );
};

export default ScrollProgress;
