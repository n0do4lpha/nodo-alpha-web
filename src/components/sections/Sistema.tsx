import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import TextReveal from '../ui/TextReveal';

const Sistema = () => {
    const { t } = useTranslation();

    return (
        <section className="py-48 px-6 md:px-12 bg-black text-white relative overflow-hidden">
            {/* Background Architecture */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="container mx-auto max-w-[1400px] relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-32 max-w-4xl"
                >
                    <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.5em] font-bold block mb-8">
                        <TextReveal>{t('sistema.header')}</TextReveal>
                    </span>
                    <h2 className="text-6xl md:text-9xl font-serif font-medium leading-[0.85] tracking-tighter">
                        <TextReveal as="span">{t('sistema.title')}</TextReveal> <br />
                        <span className="italic text-white/50">
                            <TextReveal as="span">{t('sistema.highlight')}</TextReveal>
                        </span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((num, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className="group relative border-t border-white/20 pt-12 pb-24 flex flex-col justify-between min-h-[500px] hover:bg-white/5 transition-colors duration-500 px-6"
                        >
                            <div>
                                <span className="text-[5rem] md:text-[8rem] font-serif italic text-white/10 leading-none block mb-12 group-hover:text-mistral/20 transition-colors duration-500">
                                    0{num}
                                </span>
                                <h3 className="text-3xl font-serif font-medium mb-6">
                                    {t(`sistema.card${num}.title` as any)}
                                </h3>
                                <p className="text-white/60 font-light leading-relaxed max-w-xs text-lg">
                                    {t(`sistema.card${num}.desc` as any)}
                                </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-12">
                                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 group-hover:text-mistral transition-colors">
                                    {num === 1 ? 'AUDIT_PROTOCOL' : num === 2 ? 'LOGIC_MAPPING' : 'IDENTITY_SYNC'}
                                </span>
                                <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-mistral group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Sistema;

