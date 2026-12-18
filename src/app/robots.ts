import type { MetadataRoute } from 'next';
import { NOINDEX } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  // Preview deployments are closed to crawlers entirely.
  if (NOINDEX) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'] }, sitemap: 'https://privox.tech/sitemap.xml' };
}
