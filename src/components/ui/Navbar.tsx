import { useState, useCallback } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import MenuOverlay from './MenuOverlay';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from './TextReveal';

/**
 * Navbar Component
 * Sticky navigation with scroll detection and mobile menu
 * Includes i18n support, dark mode, and accessibility features
 */
const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const location = useLocation();
    const { t } = useTranslation();

    // Optimized scroll handler
    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    // Optimized diagnosis scroll handler
    const handleDiagnosisClick = useCallback(() => {
        if (location.pathname !== '/') {
            window.location.href = '/#diagnosis';
        } else {
            document.getElementById('diagnosis')?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [location.pathname]);

    return (
        <>
            <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-border py-4'
                    : 'bg-transparent py-6'
                    }`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 group relative z-50"
                        aria-label="Nodo Alpha - Home"
                    >
                        <img src="/assets/logo-light.png" alt="Nodo Alpha" className="h-8 w-auto dark:hidden" />
                        <img src="/assets/logo-dark.png" alt="Nodo Alpha" className="h-8 w-auto hidden dark:block" />
                        <span className="text-xl font-serif font-medium tracking-tight text-black dark:text-white transition-colors">
                            Nodo Alpha
                        </span>
                        <div className="w-1.5 h-1.5 bg-mistral rounded-full opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-12">
                        <nav className="flex items-center gap-8" aria-label="Primary navigation">
                            <NavLink to="/"><TextReveal>{t('nav.start')}</TextReveal></NavLink>
                            <NavLink to="/proceso"><TextReveal>{t('nav.process')}</TextReveal></NavLink>
                            <NavLink to="/nosotros"><TextReveal>{t('nav.about')}</TextReveal></NavLink>
                        </nav>

                        {/* CTA Button */}
                        <button
                            onClick={handleDiagnosisClick}
                            className="group relative px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full overflow-hidden transition-all duration-300 hover:scale-[1.03]"
                            aria-label="Go to diagnosis section"
                        >
                            <span className="relative z-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                                <TextReveal>{t('nav.diagnosis')}</TextReveal>
                                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                            </span>
                            <div className="absolute inset-x-0 bottom-0 h-full bg-mistral translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="md:hidden text-black dark:text-white p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                    >
                        <Menu className="w-6 h-6" aria-hidden="true" />
                    </button>
                </div>
            </motion.nav>
        </>
    );
};

/**
 * NavLink Component
 * Styled navigation link with hover effects
 */
const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <Link
        to={to}
        className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted hover:text-mistral transition-colors"
    >
        {children}
    </Link>
);

export default Navbar;
