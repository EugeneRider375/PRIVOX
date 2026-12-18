import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { LOCALES, SITE, NOINDEX } from './site';
import { illustration } from './illustrations';

export async function pageMeta(locale: string, key: string, path: string, noindex = false): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const og = illustration('og-image');
  const images = og ? [{ url: og.src, width: og.w, height: og.h }] : undefined;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}${path}`])), 'x-default': `/en${path}` },
    },
    openGraph: { title, description, type: 'website', url: `${SITE}/${locale}${path}`, siteName: 'PRIVOX', locale, images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images: images?.map((i) => i.url) },
    icons: { icon: '/icons/privox-ptt-icon-192.png', apple: '/icons/privox-ptt-icon-192.png' },
    robots: noindex || NOINDEX ? { index: false, follow: false } : undefined,
  };
}
