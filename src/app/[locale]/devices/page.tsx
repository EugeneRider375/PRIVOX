import { getLocale, getTranslations } from 'next-intl/server';
import { Section, Heading } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import StatusBadge from '@/components/ui/StatusBadge';
import { pageMeta } from '@/lib/meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMeta((await params).locale, 'devices', '/devices');
}

export default async function DevicesPage() {
  const locale = await getLocale();
  const t = await getTranslations('devices');
  const groups = t.raw('groups') as { t: string; items: { n: string; note: string; s: string }[] }[];
  return (
    <>
      <Section>
        <Heading as="h1" badge={t('badge')} title={t('title')} lead={t('lead')} />
        <div className="space-y-10">
          {groups.map((g) => (
            <div key={g.t}>
              <h2 className="mb-4 text-xl font-semibold text-white">{g.t}</h2>
              <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
                {g.items.map((i) => (
                  <li key={i.n} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
                    <div className="min-w-0 max-w-2xl">
                      <div className="font-medium text-slate-100">{i.n}</div>
                      <div className="mt-1 text-sm text-slate-400">{i.note}</div>
                    </div>
                    <StatusBadge status={i.s} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-xs text-slate-400">{t('disclaimer')}</p>
      </Section>
      <Section tone="alt">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('ctaTitle')}</h2>
          <p className="mt-3 text-slate-300">{t('ctaText')}</p>
          <div className="mt-6"><Button href={`/${locale}/contact?topic=integration`}>{t('ctaBtn')}</Button></div>
        </div>
      </Section>
    </>
  );
}
