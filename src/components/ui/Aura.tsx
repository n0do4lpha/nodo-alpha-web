import { useEffect } from 'react';
import { motion, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';

/**
 * Aura Component
 * Creates a subtle, atmospheric lighting effect that follows the cursor
 * Adds depth and "life" to the interface
 */
const Aura = () => {
    // Mouse position values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation
    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // No centering needed for radial-gradient center point, we track cursor exactly
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Use motion template for performant mask updates
    const maskImage = useMotionTemplate`radial-gradient(270px circle at ${x}px ${y}px, black, transparent)`;

    // Grid SVG Pattern
    const gridSvg = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 40H0V0h40v40zM1 39h38V1H1v38z' fill='%23000000' fill-opacity='1'/%3E%3C/svg%3E")`;

    return (
        <motion.div
            className="fixed inset-0 pointer-events-none z-10 mix-blend-multiply dark:mix-blend-screen"
            style={{ maskImage, WebkitMaskImage: maskImage }}
        >
            {/* The revealed content: A colored grid */}
            <div
                className="absolute inset-0 bg-mistral"
                style={{
                    opacity: 0.3, // Reduced intensity for subtler effect

                    maskImage: gridSvg,
                    WebkitMaskImage: gridSvg,
                    maskRepeat: 'repeat',
                    WebkitMaskRepeat: 'repeat'
                }}
            />
        </motion.div>
    );
};

export default Aura;
