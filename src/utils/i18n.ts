/**
 * i18n utility for Or Estates
 * 
 * Simple locale string loader. Currently returns English strings.
 * Ready to be extended with locale detection, URL-based routing,
 * or integration with a CMS/Supabase for dynamic translations.
 * 
 * Usage:
 *   import { t, getLocale } from '../utils/i18n';
 *   const label = t('nav.properties'); // "Properties"
 */

import en from '../data/i18n/en.json';
import fr from '../data/i18n/fr.json';

type Locale = 'en' | 'fr';

const translations: Record<Locale, Record<string, any>> = { en, fr };

// Default locale — can be overridden by URL param, cookie, or browser setting
let currentLocale: Locale = 'en';

/**
 * Set the active locale
 */
export function setLocale(locale: Locale): void {
  currentLocale = locale;
}

/**
 * Get the current locale
 */
export function getLocale(): Locale {
  return currentLocale;
}

/**
 * Get a translation string by dot-notation key
 * Example: t('hero.title') => "Exceptional Properties."
 */
export function t(key: string, locale?: Locale): string {
  const lang = locale || currentLocale;
  const keys = key.split('.');
  let value: any = translations[lang];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // Fallback to English if key not found in target locale
      let fallback: any = translations['en'];
      for (const fk of keys) {
        if (fallback && typeof fallback === 'object' && fk in fallback) {
          fallback = fallback[fk];
        } else {
          return key; // Return key as last resort
        }
      }
      return typeof fallback === 'string' ? fallback : key;
    }
  }

  return typeof value === 'string' ? value : key;
}

/**
 * Get all available locales
 */
export function getAvailableLocales(): Locale[] {
  return Object.keys(translations) as Locale[];
}
