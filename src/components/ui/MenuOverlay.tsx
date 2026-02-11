import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCallback, useEffect } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

interface MenuOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * MenuOverlay Component
 * Full-screen mobile navigation menu with animations
 * Includes i18n support, dark mode, and accessibility features
 */
const MenuOverlay = ({ isOpen, onClose }: MenuOverlayProps) => {
    const { t } = useTranslation();

    // Navigation links configuration
    const links = [
        { to: "/", number: "01", text: t('nav.start') },
        { to: "/proceso", number: "02", text: t('nav.process') },
        { to: "/nosotros", number: "03", text: t('nav.about') },
    ];

    // Optimized diagnosis scroll handler with useCallback
    const handleDiagnosisClick = useCallback(() => {
        onClose();
        const diagnosisElement = document.getElementById('diagnosis');
        if (diagnosisElement) {
            diagnosisElement.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = '/#diagnosis';
        }
    }, [onClose]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Close menu on ESC key press (accessibility)
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed inset-0 z-[60] bg-paper dark:bg-black flex flex-col p-8 md:hidden transition-colors duration-500"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation menu"
                >
                    {/* Background Grid */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" aria-hidden="true" />

                    {/* Grain Overlay */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" aria-hidden="true" />

                    {/* Header */}
                    <div className="flex justify-between items-center mb-20 relative z-10">
                        <div>
                            <div className="flex items-center gap-3">
                                <img src="/assets/logo-light.png" alt="Nodo Alpha" className="h-8 w-auto dark:hidden" />
                                <img src="/assets/logo-dark.png" alt="Nodo Alpha" className="h-8 w-auto hidden dark:block" />
                                <span className="font-serif font-medium text-xl tracking-tight text-black dark:text-white transition-colors">
                                    Nodo Alpha
                                </span>
                            </div>
                            <span className="block font-mono text-[8px] text-mistral mt-1 uppercase tracking-widest leading-none">
                                Access_Granted // v4.2
                            </span>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 border border-border flex items-center justify-center hover:bg-mistral hover:border-mistral hover:text-white transition-all duration-300 relative overflow-hidden group"
                            aria-label="Close menu"
                        >
                            <X className="w-5 h-5 relative z-10" aria-hidden="true" />
                            <div className="absolute inset-0 bg-mistral translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-8 relative z-10" aria-label="Main navigation">
                        {links.map((link, i) => (
                            <motion.div
                                key={link.to}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.1 }}
                            >
                                <Link
                                    to={link.to}
                                    onClick={onClose}
                                    className="flex items-baseline gap-6 group"
                                    aria-label={`Navigate to ${link.text}`}
                                >
                                    <span className="font-mono text-xs text-mistral opacity-50 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                                        {link.number}
                                    </span>
                                    <span className="text-5xl font-serif font-medium text-black dark:text-white tracking-tight group-hover:italic transition-all duration-300">
                                        {link.text}
                                    </span>
                                </Link>
                            </motion.div>
                        ))}

                        {/* Diagnosis CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + links.length * 0.1 }}
                        >
                            <button
                                onClick={handleDiagnosisClick}
                                className="flex items-center gap-4 group mt-4 w-full text-left"
                                aria-label="Go to diagnosis section"
                            >
                                <span className="font-mono text-xs text-mistral opacity-50 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                                    04
                                </span>
                                <div className="flex-1 flex items-center justify-between border-b border-border pb-4">
                                    <span className="text-5xl font-serif font-medium text-black dark:text-white tracking-tight group-hover:italic transition-all duration-300">
                                        {t('nav.diagnosis')}
                                    </span>
                                    <ArrowRight
                                        className="w-8 h-8 text-mistral translate-x-[-20px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
                                        aria-hidden="true"
                                    />
                                </div>
                            </button>
                        </motion.div>
                    </nav>

                    {/* Footer Info */}
                    <div className="mt-auto border-t border-border pt-8 relative z-10">
                        <div className="grid grid-cols-2 gap-8 mb-8">
                            <div>
                                <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest block mb-1">
                                    {t('footer.location').split(':')[0]}
                                </span>
                                <p className="text-xs font-mono text-black dark:text-white transition-colors">
                                    GLOBAL / REMOTE
                                </p>
                            </div>
                            <div>
                                <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest block mb-1">
                                    Estado
                                </span>
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-mistral rounded-full animate-pulse" aria-hidden="true" />
                                    <p className="text-xs font-mono text-black dark:text-white uppercase transition-colors">
                                        Sistemas Activos
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Technical Data Stream */}
                        <div
                            className="font-mono text-[7px] text-text-muted/40 uppercase tracking-[0.3em] overflow-hidden whitespace-nowrap"
                            aria-hidden="true"
                        >
                            <motion.div
                                animate={{ x: [0, -1000] }}
                                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                            >
                                SECURE_TUNNEL_ESTABLISHED // ENCRYPTION_LEVEL: AES-256 // NODES_CONNECTED: 04 // LATENCY: 0.002MS // ARCHITECTURE: ORGANIC_ENGINEERING // PROTOCOL: ALPHA_v4.2 // STATUS: READY_FOR_DEPLOYMENT //
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MenuOverlay;
