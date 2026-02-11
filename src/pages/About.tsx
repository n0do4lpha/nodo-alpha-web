import { motion } from 'framer-motion';
import { useTranslation } from '../hooks/useTranslation';
import TextReveal from '../components/ui/TextReveal';

const About = () => {
    const { t } = useTranslation();

    return (
        <div className="pt-32 pb-24 bg-paper dark:bg-black min-h-screen relative overflow-hidden transition-colors duration-500">
            {/* Background Architecture */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.3] pointer-events-none" />
            <div className="absolute top-0 right-1/4 w-px h-full bg-border/40 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                    className="mb-32"
                >
                    <span className="text-mistral font-mono text-xs uppercase tracking-[0.5em] mb-4 block">
                        <TextReveal>{t('about.manifesto')}</TextReveal>
                    </span>
                    <h1 className="text-5xl md:text-8xl font-serif font-medium leading-[0.9] tracking-tight text-black dark:text-white max-w-5xl transition-colors">
                        <TextReveal as="span">{t('about.title')}</TextReveal> <br />
                        <span className="italic text-text-muted">
                            <TextReveal as="span">{t('about.highlight')}</TextReveal>
                        </span>
                    </h1>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-40">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                        className="lg:col-span-7 relative group"
                    >
                        <div className="absolute -top-4 -left-4 px-3 py-1 bg-black dark:bg-white text-white dark:text-black text-[10px] font-mono uppercase tracking-widest z-20">
                            Studio_Ref: ALPHA_HQ
                        </div>
                        <div className="aspect-[16/9] bg-surface border border-border overflow-hidden relative grayscale">
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                                alt="Studio space"
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[3s]"
                            />
                            {/* Scanning Line */}
                            <motion.div
                                animate={{ top: ['0%', '100%', '0%'] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 w-full h-0.5 bg-mistral/20 shadow-[0_0_15px_rgba(255,92,0,0.3)] z-10"
                            />
                            <div className="absolute inset-0 bg-grid-pattern opacity-10" />

                            {/* UI Elements Overlay */}
                            <div className="absolute top-4 right-4 font-mono text-[8px] text-white/40">
                                CAM_01 // ACTIVE
                            </div>
                        </div>
                        <div className="mt-4 flex justify-between font-mono text-[10px] text-text-muted uppercase tracking-widest">
                            <span>Analysis: Stable</span>
                            <span>Phase: Alpha_Growth</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-5 flex flex-col justify-center"
                    >
                        <h2 className="text-2xl font-serif italic mb-8 text-black dark:text-white transition-colors">Our Thesis</h2>
                        <div className="space-y-6">
                            <p className="text-xl text-text-muted font-light leading-relaxed">
                                {t('about.p1')}
                            </p>
                            <p className="text-lg text-text-muted font-light opacity-60 leading-relaxed border-l border-border pl-6">
                                {t('about.p2')}
                            </p>
                        </div>
                    </motion.div>
                </div>

                <div className="border-t border-border pt-20">
                    <div className="flex flex-col items-start md:items-center text-left md:text-center space-y-8">
                        <div className="space-y-4">
                            <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.4em] font-bold">Operaciones</span>
                            <h3 className="font-serif text-4xl md:text-6xl italic text-black dark:text-white transition-colors">{t('about.location')}</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                            <div className="space-y-2">
                                <span className="block text-black dark:text-white font-bold transition-colors">{t('about.contact')}</span>
                                <a href="mailto:partners@nodoalpha.com" className="hover:text-mistral transition-colors">partners@nodoalpha.com</a>
                            </div>
                            <div className="space-y-2">
                                <span className="block text-black dark:text-white font-bold transition-colors">Soporte Técnico</span>
                                <a href="mailto:support@nodoalpha.com" className="hover:text-mistral transition-colors">support@nodoalpha.com</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
