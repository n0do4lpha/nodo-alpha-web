import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-paper dark:bg-black border-t border-border pt-24 pb-12 px-6 relative overflow-hidden transition-colors duration-500">
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

            <div className="container mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <img src="/assets/logo-light.png" alt="Nodo Alpha" className="h-10 w-auto dark:hidden" />
                            <img src="/assets/logo-dark.png" alt="Nodo Alpha" className="h-10 w-auto hidden dark:block" />
                            <h2 className="text-4xl font-serif font-medium tracking-tight text-black dark:text-white transition-colors">Nodo Alpha</h2>
                        </div>
                        <p className="text-text-muted max-w-sm font-light leading-relaxed">
                            {t('footer.desc')}
                            <br /><br />
                            <span className="font-mono text-xs uppercase tracking-widest text-black dark:text-white transition-colors">{t('footer.location')}</span>
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-mistral hover:border-mistral hover:text-white transition-all text-xs font-mono text-black dark:text-white">X</a>
                            <a href="#" className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-mistral hover:border-mistral hover:text-white transition-all text-xs font-mono text-black dark:text-white">IN</a>
                        </div>
                    </div>

                    <div className="flex flex-col justify-end">
                        <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest block mb-4">Mantenimiento y Updates</span>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="ingenieria@news.nodoalpha.ia"
                                className="w-full bg-transparent border-b border-border py-4 font-mono text-sm focus:outline-none focus:border-mistral transition-colors text-black dark:text-white placeholder:text-text-muted/50"
                            />
                            <button className="absolute right-0 bottom-4 text-text-muted group-hover:text-mistral transition-colors">
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-border/50">
                    <div className="flex gap-8 font-mono text-[10px] text-text-muted uppercase tracking-widest">
                        <a href="#" className="hover:text-mistral transition-colors">Protocolos_Legales</a>
                        <a href="#" className="hover:text-mistral transition-colors">Privacidad_IA</a>
                        <a href="#" className="hover:text-mistral transition-colors">Control_de_Acceso</a>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] font-mono text-text-muted">
                        <span className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-mistral rounded-full animate-pulse" />
                            {t('footer.status')}
                        </span>
                        <span className="opacity-30">|</span>
                        <span>{t('footer.rights')}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
