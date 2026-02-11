import { motion } from 'framer-motion';
import { Triangle, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from '../ui/TextReveal';

const Fugas = () => {
    const { t } = useTranslation();

    return (
        <section className="bg-paper dark:bg-black py-48 px-6 border-t border-border relative overflow-hidden transition-colors duration-500">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

            <div className="container mx-auto max-w-[1200px] relative z-10">
                <div className="mb-24">
                    <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.5em] font-bold block mb-8">
                        <TextReveal>{t('fugas.header')}</TextReveal>
                    </span>
                    <h2 className="text-5xl md:text-8xl font-serif font-medium leading-[0.9] text-black dark:text-white tracking-tighter transition-colors">
                        <TextReveal as="span">{t('fugas.title')}</TextReveal> <br />
                        <span className="italic text-text-muted/40">
                            <TextReveal as="span">{t('fugas.highlight')}</TextReveal>
                        </span>
                    </h2>
                </div>

                <div className="space-y-px bg-border/20">
                    {[1, 2, 3].map((num, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white dark:bg-zinc-900/50 p-12 grid grid-cols-1 md:grid-cols-2 gap-12 group hover:bg-surface dark:hover:bg-zinc-900 transition-colors duration-500"
                        >
                            {/* Challenge Side */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-text-muted/60 mb-2">
                                    <Triangle className="w-3 h-3 fill-current" />
                                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-bold">Challenge: {t(`fugas.c${num}.title` as any)}</span>
                                </div>
                                <p className="text-xl font-serif text-black dark:text-white leading-relaxed">
                                    {t(`fugas.c${num}.prob` as any)}
                                </p>
                            </div>

                            {/* Solution Side */}
                            <div className="space-y-4 md:border-l border-border/40 md:pl-12">
                                <div className="flex items-center gap-3 text-mistral mb-2">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-bold">Solution: {t(`fugas.c${num}.sol` as any)}</span>
                                </div>
                                <p className="text-xl font-serif text-text-muted leading-relaxed font-light">
                                    {t(`fugas.c${num}.res` as any)}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Fugas;


