import { getTranslations } from 'next-intl/server';
import { Section } from '@/components/ui/Section';
import { pageMeta } from '@/lib/meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMeta((await params).locale, 'privacy', '/privacy', true);
}

export default async function PrivacyPage() {
  const t = await getTranslations('privacy');
  return (
    <Section>
      <article className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">{t('title')}</h1>
        <p className="mt-4 text-slate-300">{t('intro')}</p>
        {(['data', 'use', 'pending'] as const).map((k) => (
          <div key={k}>
            <h2 className="mt-8 text-xl font-semibold text-white">{t(`${k}Title`)}</h2>
            <p className="mt-2 text-slate-300 leading-relaxed">{t(k)}</p>
          </div>
        ))}
      </article>
    </Section>
  );
}
