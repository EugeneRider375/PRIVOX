import { getLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { Section, Heading } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { Snowflake, Sprout, Mountain } from 'lucide-react';
import { pageMeta } from '@/lib/meta';
import { SOLUTION_IDS, SOLUTION_MODULES } from '@/lib/solutions';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMeta((await params).locale, 'solutions', '/solutions');
}

const MORE_ICONS = [Snowflake, Sprout, Mountain];

export default async function SolutionsPage() {
  const locale = await getLocale();
  const t = await getTranslations('solutions');
  const items = t.raw('items') as { t: string; d: string; m: string; b?: string[] }[];
  const featured = items.slice(0, 6);
  const more = items.slice(6);
  return (
    <>
      <Section>
        <Heading as="h1" badge={t('badge')} title={t('title')} lead={t('lead')} />
        <div className="space-y-14 sm:space-y-20">
          {featured.map((i, n) => {
            const mods = i.m.split(' · ');
            return (
              <article key={i.t} id={SOLUTION_IDS[n]} className="grid scroll-mt-24 grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={`min-w-0 ${n % 2 ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 shadow-glass">
                    <Image src={`/illustrations/solution-${SOLUTION_IDS[n]}.webp`} alt="" aria-hidden="true" width={1400} height={787} priority={n === 0}
                      sizes="(min-width:1024px) 600px, 100vw" className="h-auto w-full" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">{i.t}</h2>
                  <p className="mt-3 text-slate-300 leading-relaxed">{i.d}</p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-cyan-400">{t('benefitsTitle')}</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                    {i.b?.map((b) => <li key={b} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />{b}</li>)}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {mods.map((m, k) => <li key={m}><Link href={`/${locale}/platform/${SOLUTION_MODULES[n][k]}`} className="inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors">{m}</Link></li>)}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="alt">
        <Heading title={t('moreTitle')} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {more.map((i, n) => { const Icon = MORE_ICONS[n]; const mods = i.m.split(' · '); return (
            <article key={i.t} id={SOLUTION_IDS[n + 6]} className="flex scroll-mt-24 flex-col rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <Icon size={26} className="text-cyan-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-white">{i.t}</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{i.d}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                {mods.map((m, k) => <li key={m}><Link href={`/${locale}/platform/${SOLUTION_MODULES[n + 6][k]}`} className="inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors">{m}</Link></li>)}
              </ul>
            </article>
          ); })}
        </div>
        <p className="mt-8 max-w-4xl text-xs text-slate-400">{t('disclaimer')}</p>
      </Section>

      <Section>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('ctaTitle')}</h2>
          <p className="mt-3 text-slate-300">{t('ctaText')}</p>
          <div className="mt-6"><Button href={`/${locale}/contact?topic=general`}>{t('ctaBtn')}</Button></div>
        </div>
      </Section>
    </>
  );
}
