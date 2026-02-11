import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { es } from '../../locales/es';
import TextReveal from '../ui/TextReveal';

/**
 * Diagnosis Component (Lovable Style - Fixed Aesthetics + i18n)
 */
const Diagnosis = () => {
    const { t, language } = useTranslation();
    const [step, setStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    // Form Data State
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        sector: '',
        web: 'No',
        url_web: '',
        problema: ''
    });

    // N8N Webhook URLs
    const N8N_WEBHOOK_URL_FINAL = 'https://n8n.srv1263947.hstgr.cloud/webhook/nodo-alpha-final'; // Stable (Sheets + Confirmation)
    const N8N_WEBHOOK_URL_AI = 'https://n8n.srv1263947.hstgr.cloud/webhook/nodo-alpha-ai';       // AI Agent (Groq + Scraper)

    const steps = [
        { id: 0, title: t('diagnosis.step0.title') },
        { id: 1, title: t('diagnosis.step1.title') },
        { id: 2, title: t('diagnosis.step2.title') }
    ];

    const sectors: (keyof typeof es)[] = [
        'opt.sector.health',
        'opt.sector.beauty',
        'opt.sector.restaurant',
        'opt.sector.realestate',
        'opt.sector.ecommerce',
        'opt.sector.professional',
        'opt.sector.education',
        'opt.sector.other'
    ];

    const problems: (keyof typeof es)[] = [
        'opt.prob.leads',
        'opt.prob.response',
        'opt.prob.tasks',
        'opt.prob.auto',
        'opt.prob.system'
    ];

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const canNext = () => {
        if (step === 0) return formData.nombre.trim() !== '' && formData.email.includes('@');
        if (step === 1) return formData.sector !== '';
        if (step === 2) return formData.problema !== '';
        return false;
    };

    const handleNext = () => {
        if (canNext()) setStep(prev => prev + 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            const payload = {
                timestamp: new Date().toISOString(),
                ...formData,
                idioma: language,
                source: 'web_diagnosis'
            };

            // Send to both workflows in parallel (Fire & Forget for AI)
            const requestFinal = fetch(N8N_WEBHOOK_URL_FINAL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const requestAI = fetch(N8N_WEBHOOK_URL_AI, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            // Wait for at least the main one, but we trigger both
            await Promise.all([requestFinal, requestAI]);

            setIsSubmitted(true);
            setTimeout(() => {
                const section = document.getElementById('diagnosis');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
            }, 100);

        } catch (error) {
            console.error(error);
            setSubmitError(t('diagnosis.error') || 'Error de conexión.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // --- RENDER HELPERS ---

    // Step 0: Contact Info
    const renderStep0 = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold">{t('diagnosis.step0.name')}</label>
                <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => updateField('nombre', e.target.value)}
                    placeholder={t('diagnosis.step0.name.ph')}
                    className="w-full bg-white dark:bg-black border border-border rounded-lg px-4 py-3 focus:border-mistral focus:ring-1 focus:ring-mistral outline-none transition-all placeholder:text-gray-400 text-black dark:text-white"
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold">{t('diagnosis.step0.email')}</label>
                <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder={t('diagnosis.step0.email.ph')}
                    className="w-full bg-white dark:bg-black border border-border rounded-lg px-4 py-3 focus:border-mistral focus:ring-1 focus:ring-mistral outline-none transition-all placeholder:text-gray-400 text-black dark:text-white"
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold">{t('diagnosis.step0.phone')}</label>
                <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => updateField('telefono', e.target.value)}
                    placeholder={t('diagnosis.step0.phone.ph')}
                    className="w-full bg-white dark:bg-black border border-border rounded-lg px-4 py-3 focus:border-mistral focus:ring-1 focus:ring-mistral outline-none transition-all placeholder:text-gray-400 text-black dark:text-white"
                />
            </div>
        </div>
    );

    // Step 1: Business Profile
    const renderStep1 = () => (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold block">{t('diagnosis.step1.sector.label')}</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {sectors.map((key) => {
                        const label = t(key);
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => updateField('sector', label)}
                                className={`px-4 py-3 text-sm text-left border rounded-lg transition-all duration-200 
                                    ${formData.sector === label
                                        ? 'bg-mistral text-white border-mistral font-bold shadow-lg shadow-mistral/20'
                                        : 'bg-white dark:bg-black border-border text-black dark:text-gray-300 hover:border-mistral/50 hover:bg-gray-50 dark:hover:bg-white/5'
                                    }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold block">{t('diagnosis.step1.web.label')}</label>
                <div className="flex gap-4">
                    {[t('diagnosis.step1.web.yes'), t('diagnosis.step1.web.no')].map((opt) => (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => updateField('web', opt)}
                            className={`flex-1 px-4 py-3 text-sm border rounded-lg transition-all duration-200 
                                ${formData.web === opt
                                    ? 'bg-mistral text-white border-mistral font-bold shadow-md shadow-mistral/20'
                                    : 'bg-white dark:bg-black border-border text-black dark:text-gray-300 hover:border-mistral/50 hover:bg-gray-50 dark:hover:bg-white/5'
                                }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {formData.web === t('diagnosis.step1.web.yes') && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-2 overflow-hidden"
                >
                    <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold">{t('diagnosis.step1.web.url')}</label>
                    <input
                        type="url"
                        value={formData.url_web}
                        onChange={(e) => updateField('url_web', e.target.value)}
                        placeholder={t('diagnosis.step1.web.url.ph')}
                        className="w-full bg-white dark:bg-black border border-border rounded-lg px-4 py-3 focus:border-mistral focus:ring-1 focus:ring-mistral outline-none transition-all placeholder:text-gray-400 text-black dark:text-white"
                    />
                </motion.div>
            )}
        </div>
    );

    // Step 2: Pain Points (Final)
    const renderStep2 = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-3">
                <label className="text-xs font-mono uppercase tracking-widest text-mistral font-bold block">{t('diagnosis.step2.problem.label')}</label>
                <div className="space-y-3">
                    {problems.map((key) => {
                        const label = t(key);
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => updateField('problema', label)}
                                className={`w-full px-5 py-4 text-left border rounded-lg transition-all duration-200 flex items-center justify-between group
                                    ${formData.problema === label
                                        ? 'bg-mistral text-white border-mistral font-bold shadow-lg shadow-mistral/20'
                                        : 'bg-white dark:bg-black border-border text-black dark:text-gray-300 hover:border-mistral/50 hover:bg-gray-50 dark:hover:bg-white/5'
                                    }`}
                            >
                                <span className="text-sm md:text-base">{label}</span>
                                {formData.problema === label && <CheckCircle2 className="w-5 h-5 text-white" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="flex items-start gap-3 pt-2 bg-gray-50 dark:bg-white/5 p-4 rounded-lg border border-border">
                <input type="checkbox" id="privacy" className="mt-1 w-4 h-4 accent-mistral rounded border-gray-300" defaultChecked />
                <label htmlFor="privacy" className="text-xs text-text-muted cursor-pointer leading-relaxed">
                    {t('diagnosis.privacy')}
                </label>
            </div>
        </div>
    );

    // --- SUCCESS VIEW ---
    if (isSubmitted) {
        return (
            <section className="py-32 px-6 bg-paper dark:bg-black relative overflow-hidden flex items-center justify-center text-center">
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 max-w-lg bg-white dark:bg-zinc-900 border border-border p-12 rounded-2xl shadow-2xl"
                >
                    <div className="w-16 h-16 bg-mistral text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-mistral/30">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-serif mb-4 text-black dark:text-white">{t('diagnosis.success.title')}</h2>
                    <p className="text-text-muted font-light leading-relaxed">
                        {t('diagnosis.success.desc').replace('{name}', formData.nombre)} <br />
                        <span className="text-xs opacity-70 mt-2 block">({formData.sector})</span>
                    </p>
                </motion.div>
            </section>
        );
    }

    return (
        <section id="diagnosis" className="pt-24 pb-32 px-4 md:px-6 bg-paper dark:bg-black relative border-t border-border transition-colors duration-500">
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

            <div className="container mx-auto max-w-4xl relative z-10">

                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-mistral font-mono text-xs uppercase tracking-[0.3em] font-bold block mb-3">
                        <TextReveal>{t('diagnosis.header')}</TextReveal>
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-black dark:text-white mb-4">
                        {t('diagnosis.title')}
                    </h2>
                    <p className="text-text-muted max-w-lg mx-auto text-sm md:text-base">
                        {t('diagnosis.desc')}
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="max-w-xl mx-auto mb-10">
                    <div className="flex justify-between relative">
                        {/* Background Line */}
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -z-10 -translate-y-1/2" />

                        {/* Active Progress Line */}
                        <div
                            className="absolute top-1/2 left-0 h-0.5 bg-mistral -z-10 -translate-y-1/2 transition-all duration-500"
                            style={{ width: `${step * 50}%` }}
                        />

                        {steps.map((s, i) => (
                            <div key={s.id} className="flex flex-col items-center bg-paper dark:bg-black px-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 
                                    ${i <= step
                                        ? 'border-mistral bg-mistral text-white scale-110 shadow-lg shadow-mistral/20'
                                        : 'border-border bg-white dark:bg-zinc-800 text-gray-400'
                                    }`}>
                                    {i + 1}
                                </div>
                                <span className={`text-[10px] mt-2 font-mono uppercase tracking-widest transition-colors ${i <= step ? 'text-mistral font-bold' : 'text-gray-400'}`}>
                                    {s.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Form Card */}
                <div className="max-w-xl mx-auto">
                    <motion.div
                        className="bg-white dark:bg-zinc-900 border border-border p-6 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden"
                        layout
                    >
                        {/* Mistral Glow Effect inside card */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-mistral/5 rounded-full blur-3xl pointer-events-none" />

                        <form onSubmit={handleSubmit}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.25 }}
                                    className="min-h-[300px]"
                                >
                                    {step === 0 && renderStep0()}
                                    {step === 1 && renderStep1()}
                                    {step === 2 && renderStep2()}
                                </motion.div>
                            </AnimatePresence>

                            {/* Error Message */}
                            {submitError && (
                                <div className="text-red-500 text-xs text-center mb-4 font-mono">
                                    {submitError}
                                </div>
                            )}

                            {/* Footer Buttons */}
                            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
                                {step > 0 ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(prev => prev - 1)}
                                        className="text-text-muted hover:text-mistral transition-colors text-xs uppercase tracking-widest font-mono font-bold"
                                    >
                                        {t('diagnosis.back')}
                                    </button>
                                ) : <div />}

                                {step < 2 ? (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        disabled={!canNext()}
                                        className="bg-black dark:bg-white text-white dark:text-black px-6 py-2.5 rounded-lg text-xs uppercase tracking-widest font-mono font-bold hover:bg-mistral hover:text-white dark:hover:bg-mistral dark:hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                                    >
                                        {t('diagnosis.next')}
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={!canNext() || isSubmitting}
                                        className="bg-mistral text-white px-8 py-2.5 rounded-lg text-xs uppercase tracking-widest font-mono font-bold hover:shadow-[0_0_15px_rgba(255,59,48,0.4)] hover:scale-105 transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-mistral/20"
                                    >
                                        {isSubmitting ? t('diagnosis.sending') : t('diagnosis.submit')}
                                    </button>
                                )}
                            </div>
                        </form>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Diagnosis;
