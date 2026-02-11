import { useCallback } from 'react';
import { useSettings } from '../context/SettingsContext';
import { es } from '../locales/es';
import { en } from '../locales/en';

// Translation dictionary mapping
const translations = { es, en };

/**
 * useTranslation Hook
 * Provides translation function based on current language setting
 * @returns {Object} - Contains translation function (t) and current language
 */
export const useTranslation = () => {
    const { language } = useSettings();

    /**
     * Translation function
     * Memoized to prevent unnecessary re-renders in consumers
     * @param {string} key - Translation key from locale files
     * @returns {string} - Translated string or key if not found
     */
    const t = useCallback((key: keyof typeof es): string => {
        return translations[language][key] || key;
    }, [language]);

    return { t, language };
};
