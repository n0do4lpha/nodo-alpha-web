import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from '../ui/TextReveal';

const Context = () => {
    const { t } = useTranslation();

    return (
        <section className="py-40 px-6 md:px-12 bg-white dark:bg-black relative overflow-hidden transition-colors duration-500">
            {/* Fine Header Line */}
            <div className="absolute top-0 left-0 w-full h-px bg-border/40" />

            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    {/* Text Section - Engineering Report */}
                    <div className="flex flex-col gap-12 sticky top-32">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.4em] font-bold">
                                    <TextReveal>{t('context.header')}</TextReveal>
                                </span>
                                <div className="h-px w-12 bg-mistral/30" />
                            </div>

                            <h2 className="text-5xl md:text-8xl font-serif font-medium leading-[0.85] text-black dark:text-white tracking-tighter mb-10 transition-colors">
                                <TextReveal as="span">{t('context.title')}</TextReveal> <br />
                                <span className="italic text-text-muted/40">
                                    <TextReveal as="span">{t('context.highlight')}</TextReveal>
                                </span>
                            </h2>

                            <p className="text-xl md:text-2xl text-text-muted font-light leading-relaxed mb-10">
                                {t('context.p1')} <br /><br />
                                <span className="text-black dark:text-white font-medium">{t('context.p2')}</span>
                            </p>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="space-y-6"
                            >
                                <a href="/proceso" className="group inline-flex items-center gap-3 py-4 px-8 border border-black dark:border-white rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-500 font-mono text-[11px] uppercase tracking-widest text-black dark:text-white">
                                    Ver Análisis Técnico
                                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Technical Specs Counter */}
                        <div className="grid grid-cols-2 gap-12 border-t border-border pt-12">
                            <div className="space-y-2">
                                <span className="block text-4xl font-serif italic text-black dark:text-white font-light leading-none">84%</span>
                                <span className="block text-[9px] font-mono text-mistral uppercase tracking-[0.2em] font-bold"><TextReveal>{t('context.metric')}</TextReveal></span>
                                <p className="text-[10px] text-text-muted leading-relaxed max-w-[150px]">Ineficiencia base detectada en sistemas de gestión tradicional.</p>
                            </div>
                            <div className="space-y-2">
                                <span className="block text-4xl font-serif italic text-black dark:text-white font-light leading-none">1.2<span className="text-xl">s</span></span>
                                <span className="block text-[9px] font-mono text-mistral uppercase tracking-[0.2em] font-bold">Latencia_Decisión</span>
                                <p className="text-[10px] text-text-muted leading-relaxed max-w-[150px]">Tiempo muerto promedio entre adquisición de datos y ejecución.</p>
                            </div>
                        </div>
                    </div>

                    {/* Image Section - Engineering Blueprint */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden bg-surface dark:bg-white/5 group">
                            {/* Scanning Animation */}
                            <motion.div
                                animate={{ top: ['-10%', '110%'] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-x-0 h-[20%] bg-gradient-to-b from-transparent via-mistral/10 to-transparent z-10 pointer-events-none"
                            />

                            <img
                                src="/assets/audit.png"
                                alt="Technical Anatomy"
                                className="w-full h-full object-cover grayscale brightness-[1.05] group-hover:scale-105 transition-transform duration-[3s]"
                            />

                            {/* UI Overlays */}
                            <div className="absolute top-6 left-6 font-mono text-[9px] text-black/40 dark:text-white/40 space-y-1">
                                <div>AUDIT_ID: ALPHA_992</div>
                                <div>SCALE: 1:0.02</div>
                            </div>

                            <div className="absolute bottom-6 right-6 flex flex-col items-end gap-2">
                                <div className="px-2 py-1 bg-black text-white font-mono text-[8px] uppercase tracking-widest">
                                    Verified_Output
                                </div>
                                <div className="w-16 h-px bg-black/20 dark:bg-white/20" />
                            </div>
                        </div>

                        {/* Annotation Lines */}
                        <div className="absolute -top-12 -right-12 w-24 h-24 border-t border-r border-mistral/30 pointer-events-none" />
                        <div className="absolute -bottom-12 -left-12 w-24 h-24 border-b border-l border-mistral/30 pointer-events-none" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Context;

