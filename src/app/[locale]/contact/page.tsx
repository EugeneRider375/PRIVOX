import { Suspense } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Section, Heading } from '@/components/ui/Section';
import ContactForm from '@/components/ui/ContactForm';
import Button from '@/components/ui/Button';
import { CONTACT_ENABLED, demoUrl } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMeta((await params).locale, 'contact', '/contact', !CONTACT_ENABLED);
}

export default async function ContactPage() {
  const t = await getTranslations('contact');
  const locale = await getLocale();
  return (
    <Section>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 min-w-0">
        <Heading as="h1" badge={t('badge')} title={t('title')} lead={CONTACT_ENABLED ? t('lead') : t('disabledLead')} />
        {CONTACT_ENABLED ? (
          <Suspense fallback={null}><ContactForm /></Suspense>
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-semibold text-white">{t('disabledTitle')}</h2>
            <p className="mt-2 text-slate-300">{t('disabledText')}</p>
            <div className="mt-5"><Button href={demoUrl(locale)} external variant="secondary">{t('demoBtn')}</Button></div>
          </div>
        )}
        </div>
        {CONTACT_ENABLED && <aside className="lg:pt-24">
          <h2 className="text-lg font-semibold text-white">{t('nextTitle')}</h2>
          <ol className="mt-4 space-y-4">
            {(t.raw('next') as string[]).map((n, i) => (
              <li key={n} className="flex gap-3 text-sm text-slate-300"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cyan-400/40 text-xs text-cyan-300">{i + 1}</span>{n}</li>
            ))}
          </ol>
        </aside>}
      </div>
    </Section>
  );
}
