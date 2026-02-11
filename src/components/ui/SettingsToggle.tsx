import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

/**
 * SettingsToggle Component
 * Unified floating controls for theme and language
 * Positioned fixed bottom-left with glassmorphism design
 */
const SettingsToggle = () => {
    const { theme, toggleTheme, language, toggleLanguage } = useSettings();

    return (
        <motion.div
            className="fixed bottom-8 left-8 z-50 flex items-center gap-2 p-1.5 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-full border border-black/5 dark:border-white/10 shadow-lg shadow-black/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
        >
            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className="relative w-9 h-9 flex items-center justify-center rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Toggle theme"
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={theme}
                        initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {theme === 'light' ? (
                            <Moon size={16} className="text-black/70" />
                        ) : (
                            <Sun size={16} className="text-white/70" />
                        )}
                    </motion.div>
                </AnimatePresence>
            </button>

            {/* Divider */}
            <div className="w-px h-4 bg-black/10 dark:bg-white/10" />

            {/* Language Toggle */}
            <button
                onClick={toggleLanguage}
                className="relative h-9 px-3 flex items-center justify-center rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Toggle language"
            >
                <motion.div
                    key={language}
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -5, opacity: 0 }}
                    className="flex items-center gap-2"
                >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/70 dark:text-white/70">
                        {language}
                    </span>
                </motion.div>
            </button>
        </motion.div>
    );
};

export default SettingsToggle;
