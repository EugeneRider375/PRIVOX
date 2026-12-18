import type { MetadataRoute } from 'next';
import { LOCALES, PAGES, SITE, CONTACT_ENABLED } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = CONTACT_ENABLED ? PAGES : PAGES.filter((p) => p !== '/contact');
  return LOCALES.flatMap((l) =>
    pages.map((p) => ({
      url: `${SITE}/${l}${p}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((x) => [x, `${SITE}/${x}${p}`])) },
    })),
  );
}
