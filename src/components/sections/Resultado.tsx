import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from '../ui/TextReveal';

const Resultado = () => {
    const { t } = useTranslation();

    return (
        <section className="min-h-[90vh] w-full bg-black text-white relative overflow-hidden flex flex-col justify-center px-6 py-32">
            {/* Background Architecture */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="container mx-auto relative z-10 text-center">
                <div className="max-w-5xl mx-auto flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-12"
                    >
                        <div className="flex flex-col items-center gap-6">
                            <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.5em] font-bold">
                                <TextReveal>{t('result.protocol')}</TextReveal>
                            </span>
                            <div className="w-12 h-px bg-mistral/50" />
                        </div>

                        <h2 className="text-6xl md:text-[10rem] font-serif font-medium leading-[0.8] tracking-tighter mb-20 px-4">
                            <TextReveal as="span">{t('result.title')}</TextReveal> <br />
                            <span className="italic text-white/30">
                                <TextReveal as="span">{t('result.highlight')}</TextReveal>
                            </span>
                        </h2>

                        <div className="space-y-12 flex flex-col items-center">
                            <button
                                onClick={() => {
                                    document.getElementById('diagnosis')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="group relative px-14 py-7 bg-white text-black rounded-full overflow-hidden transition-all duration-500 hover:scale-[1.05] active:scale-[0.98] shadow-2xl shadow-mistral/10"
                            >
                                <span className="relative z-10 flex items-center gap-4 font-mono text-sm uppercase tracking-[0.2em] font-bold">
                                    <TextReveal>{t('result.cta')}</TextReveal>
                                    <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1" />
                                </span>
                                <div className="absolute inset-x-0 bottom-0 h-full bg-mistral translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
                            </button>

                            <div className="flex flex-col items-center gap-4">
                                <p className="text-xs font-mono text-white/30 uppercase tracking-[0.3em] font-bold">
                                    <TextReveal>{t('result.capacity')}</TextReveal>
                                </p>
                                <div className="flex gap-1 h-3 items-end">
                                    {[1, 2, 3, 4, 5, 6, 7].map(i => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: ['4px', '12px', '4px'] }}
                                            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                                            className="w-1 bg-white/20 rounded-full"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Footer metadata details */}
            <div className="absolute bottom-12 left-0 w-full px-12 flex justify-between items-center opacity-10 font-mono text-[8px] uppercase tracking-[0.5em]">
                <div className="flex gap-8">
                    <span>Alpha_Node_Systems_v4.2</span>
                    <span className="hidden md:inline">Protocol_Alpha_Engaged</span>
                </div>
                <span>© 2026_EST.</span>
            </div>
        </section>
    );
};

export default Resultado;

