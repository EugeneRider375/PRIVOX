export const SITE = 'https://privox.tech';
export const DEMO_URL = 'https://demo.privox.tech';
export const APP_URL = 'https://ptt.privox.tech';
/** Direct link to the interactive part of the demo site, in the visitor's language. */
export const demoUrl = (locale: string) => `${DEMO_URL}${locale === 'en' ? '' : `/${locale}`}/#demo`;
/** Presentation and gateway pages exist in Russian (default path) and English; FR and DE open the English one. */
export const appPage = (name: 'business' | 'gateway', locale: string) => `${APP_URL}/${name}/${locale === 'ru' ? '' : 'en/'}`;
export const isEnglishOnly = (locale: string) => locale === 'fr' || locale === 'de';
export const LOCALES = ['en', 'fr', 'de', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

// slug in the URL -> key in messages
export const MODULES = [
  { slug: 'communication', key: 'communication', color: '#06b6d4' },
  { slug: 'dispatch', key: 'dispatch', color: '#3b82f6' },
  { slug: 'guard-patrol', key: 'patrol', color: '#22c55e' },
  { slug: 'iot', key: 'iot', color: '#a855f7' },
] as const;

export const PAGES = ['', '/platform/communication', '/platform/dispatch', '/platform/guard-patrol', '/platform/iot', '/solutions', '/devices', '/contact'];

// Preview deployments must not be indexed.
export const NOINDEX = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';

// The form is public only once the data-protection notice is ready.
export const CONTACT_ENABLED = process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED === 'true';
