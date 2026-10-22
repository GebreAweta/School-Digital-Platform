'use client';

import { create } from 'zustand';
import en from './en.json';
import am from './am.json';

export type Locale = 'en' | 'am';

export const translations = {
  en,
  am,
} as const;

interface I18nState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (path: string, fallback?: string) => string;
}

export const useI18n = create<I18nState>((set, get) => ({
  locale: 'en',
  setLocale: (locale: Locale) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('edunexus_locale', locale);
    }
    set({ locale });
  },
  toggleLocale: () => {
    const nextLocale: Locale = get().locale === 'en' ? 'am' : 'en';
    if (typeof window !== 'undefined') {
      localStorage.setItem('edunexus_locale', nextLocale);
    }
    set({ locale: nextLocale });
  },
  t: (path: string, fallback?: string) => {
    const { locale } = get();
    const dict = translations[locale];
    const parts = path.split('.');
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = dict;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        // Fallback to English if missing in target locale
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let fallbackVal: any = translations.en;
        for (const fbPart of parts) {
          if (fallbackVal && typeof fallbackVal === 'object' && fbPart in fallbackVal) {
            fallbackVal = fallbackVal[fbPart];
          } else {
            return fallback || path;
          }
        }
        return typeof fallbackVal === 'string' ? fallbackVal : fallback || path;
      }
    }

    return typeof current === 'string' ? current : fallback || path;
  },
}));

export { en, am };
