import { motion } from 'framer-motion';
import { useTranslation } from '../hooks/useTranslation';
import TextReveal from '../components/ui/TextReveal';

const Process = () => {
    const { t } = useTranslation();

    const steps = [
        {
            num: '01',
            title: t('process.phase1'),
            desc: t('process.phase1.desc'),
            deliverables: ['Mapa de Procesos', 'Reporte de Latencia']
        },
        {
            num: '02',
            title: t('process.phase2'),
            desc: t('process.phase2.desc'),
            deliverables: ['Diagrama de Nodos', 'Plan de Integración']
        },
        {
            num: '03',
            title: t('process.phase3'),
            desc: t('process.phase3.desc'),
            deliverables: ['Conexión API', 'Capa Neuronal']
        },
        {
            num: '04',
            title: t('process.phase4'),
            desc: t('process.phase4.desc'),
            deliverables: ['Reporte Mensual', 'Machine Learning']
        }
    ];

    return (
        <div className="pt-40 pb-32 bg-paper dark:bg-black min-h-screen relative overflow-hidden transition-colors duration-500">
            {/* Background Architecture */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.2] pointer-events-none" />

            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            <div className="absolute top-0 right-1/4 w-px h-full bg-border/40 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 max-w-[1200px]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="mb-32"
                >
                    <span className="text-mistral font-mono text-[10px] uppercase tracking-[0.5em] font-bold mb-8 block">Methodology // v4.2</span>
                    <h1 className="text-6xl md:text-9xl font-serif font-medium leading-[0.85] tracking-tight text-black dark:text-white max-w-5xl transition-colors">
                        <TextReveal as="span">{t('process.title')}</TextReveal> <br />
                        <span className="italic text-text-muted/40">
                            {t('process.subtitle')}
                        </span>
                    </h1>
                </motion.div>

                <div className="space-y-px bg-border/30">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.num}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="bg-paper dark:bg-zinc-900/50 p-12 md:p-16 flex flex-col md:flex-row gap-12 group hover:bg-white dark:hover:bg-zinc-900 transition-colors duration-500"
                        >
                            <span className="text-6xl font-serif italic text-mistral/20 group-hover:text-mistral transition-colors duration-500 md:w-1/4">
                                {step.num}
                            </span>

                            <div className="md:w-3/4 flex flex-col md:grid md:grid-cols-2 gap-12">
                                <div>
                                    <h3 className="text-2xl font-serif font-medium mb-4 text-black dark:text-white transition-colors">{step.title}</h3>
                                    <p className="text-lg text-text-muted font-light leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>

                                <div className="border-t md:border-t-0 md:border-l border-border/50 pt-6 md:pt-0 md:pl-8">
                                    <span className="text-[10px] font-mono text-mistral uppercase tracking-widest block mb-6 font-bold">Entregables:</span>
                                    <div className="space-y-3">
                                        {step.deliverables.map(del => (
                                            <div key={del} className="flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 bg-black dark:bg-white rounded-full transition-colors" />
                                                <span className="text-xs font-mono text-black dark:text-white uppercase tracking-wide transition-colors">{del}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Process;

