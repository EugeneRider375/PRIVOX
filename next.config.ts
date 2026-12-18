import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Metadata in <head> for every client (Lighthouse and some crawlers do not get streamed metadata).
  htmlLimitedBots: /.*/,
  // Preview deployments (Vercel) are never indexed.
  async headers() {
    const preview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
    return preview ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : [];
  },
};

export default withNextIntl(nextConfig);
