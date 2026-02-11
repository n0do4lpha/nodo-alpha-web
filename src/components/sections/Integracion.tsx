import { motion } from 'framer-motion';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from '../ui/TextReveal';

const Integracion = () => {
    const { t } = useTranslation();

    return (
        <section className="bg-white dark:bg-black pt-48 pb-24 px-6 relative overflow-hidden transition-colors duration-500">
            {/* Minimalist Background Line */}
            <div className="absolute top-0 right-1/4 w-px h-full bg-border/40 pointer-events-none" />

            <div className="container mx-auto max-w-[1200px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
                    {/* Header Side */}
                    <div className="lg:col-span-5 sticky top-32 h-fit">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.4em] font-bold block mb-8">
                                <TextReveal>{t('integration.header')}</TextReveal>
                            </span>
                            <h2 className="text-5xl md:text-8xl font-serif font-medium leading-[0.85] text-black dark:text-white tracking-tighter mb-10 transition-colors">
                                <TextReveal as="span">{t('integration.title')}</TextReveal> <br />
                                <span className="italic text-text-muted/40">
                                    <TextReveal as="span">{t('integration.highlight')}</TextReveal>
                                </span>
                            </h2>
                            <p className="text-xl text-text-muted font-light leading-relaxed max-w-sm">
                                {t('integration.desc')}
                            </p>
                        </motion.div>
                    </div>

                    {/* Timeline Side */}
                    <div className="lg:col-span-7 space-y-px bg-border/20">
                        {[1, 2, 3, 4].map((num, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-white dark:bg-zinc-900/50 p-12 flex items-start gap-12 hover:bg-paper dark:hover:bg-zinc-900 transition-all duration-500 cursor-default"
                            >
                                <span className="font-serif text-5xl italic text-mistral/20 group-hover:text-mistral transition-colors duration-500">0{num}</span>
                                <div className="space-y-4">
                                    <h3 className="font-mono text-sm font-bold text-black dark:text-white tracking-widest uppercase">
                                        {t(`integration.step${num}` as any)}
                                    </h3>
                                    <p className="text-lg text-text-muted font-light leading-relaxed">
                                        {t(`integration.step${num}.desc` as any)}
                                    </p>

                                    <div className="pt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700">
                                        <div className="w-12 h-px bg-mistral" />
                                        <span className="text-[9px] font-mono text-mistral uppercase tracking-[0.2em] font-bold">READY_FOR_SYNC</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Integracion;

