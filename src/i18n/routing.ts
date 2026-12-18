import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr', 'de', 'ru'],
  defaultLocale: 'en',
  localeDetection: false,
  // v4 sets a language cookie by default; the URL already carries the language, so no cookie is needed.
  localeCookie: false,
  // hreflang and x-default are emitted once, in the page metadata (lib/meta.ts).
  alternateLinks: false,
});
