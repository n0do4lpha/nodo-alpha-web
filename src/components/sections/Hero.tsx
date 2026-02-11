import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from '../ui/TextReveal';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="relative min-h-[95vh] flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-paper transition-colors duration-500">
            {/* Background Image Container */}
            <div className="absolute inset-x-0 top-0 h-[80vh] overflow-hidden z-20 pointer-events-none">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.15 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="w-full h-full bg-[url('/assets/hero.png')] bg-cover bg-center"
                />
            </div>

            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="container mx-auto relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mb-8"
                >
                    <span className="inline-block py-1 px-3 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-sm text-[10px] font-mono uppercase tracking-[0.3em] mb-6 text-text">
                        <TextReveal>{t('hero.status')}</TextReveal>
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-6xl md:text-9xl font-serif font-medium leading-[0.9] tracking-tight text-text mb-8"
                >
                    <TextReveal as="span">{t('hero.title')}</TextReveal> <br />
                    <span className="italic text-text-muted">
                        <TextReveal as="span">{t('hero.subtitle')}</TextReveal>
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-xl md:text-2xl font-light text-text-muted max-w-2xl leading-relaxed mb-12"
                >
                    <TextReveal as="p">{t('hero.description')}</TextReveal>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    <button
                        onClick={() => {
                            const diagnosisSection = document.getElementById('diagnosis');
                            if (diagnosisSection) {
                                diagnosisSection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="group relative px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-xl shadow-black/20 dark:shadow-white/5"
                    >
                        <span className="relative z-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] font-bold">
                            <TextReveal>{t('hero.cta')}</TextReveal>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-x-0 bottom-0 h-full bg-mistral translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
                    </button>

                    <div className="mt-12 flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity duration-300 text-text">
                        <div className="w-px h-12 bg-gradient-to-b from-text/0 via-text to-text/0" />
                        <span className="text-[9px] font-mono uppercase tracking-widest"><TextReveal>{t('hero.scroll')}</TextReveal></span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};


export default Hero;
