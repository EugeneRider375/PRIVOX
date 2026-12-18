import { getLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Users, Phone, Siren, MapPin, MessageSquare, ClipboardList, FileText, SlidersHorizontal, Radio, ArrowRight, Server, Cpu, Headphones } from 'lucide-react';
import { Section, Heading } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import ModuleCard from '@/components/ui/ModuleCard';
import EcosystemHero from '@/components/ui/EcosystemHero';
import Shot from '@/components/ui/Shot';
import Illustration from '@/components/ui/Illustration';
import FlowRow from '@/components/ui/FlowRow';
import Faq from '@/components/ui/Faq';
import Image from 'next/image';
import { SOLUTION_IDS } from '@/lib/solutions';
import { demoUrl, MODULES } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageMeta((await params).locale, 'home', '');
}

const CAP_ICONS = [Users, Phone, Siren, MapPin, MessageSquare, ClipboardList, FileText, SlidersHorizontal, Radio];

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations('home');
  const a = await getTranslations('alt');
  const sol = await getTranslations('solutions');
  const lm = (await getTranslations('common'))('learnMore');
  const base = `/${locale}`;
  const caps = t.raw('capabilities.items') as { t: string; d: string }[];
  const show = t.raw('showcase') as { badge: string; t: string; d: string; p: string[]; href: string }[];
  const flow = t.raw('flow.nodes') as { t: string; d: string }[];
  const faq = t.raw('faq.items') as { q: string; a: string }[];
  const solItems = sol.raw('items') as { t: string }[];

  const visuals = [
    <Illustration key="v" name="communication" alt={a('communication')} />,
    <Illustration key="m" name="dispatch" alt={a('dispatch')} />,
    <div key="t" className="flex justify-center"><Shot name="tasks" alt={a('shotTasks')} className="w-[44%] max-w-[230px]" /></div>,
    <Illustration key="p" name="patrol" alt={a('patrol')} />,
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-10 sm:pb-12 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-96 bg-hero-gradient pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-cyan-400">{t('hero.badge')}</p>
            <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">{t('hero.title')}</h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed">{t('hero.subtitle')}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button href={`${base}/contact`}>{t('hero.ctaProject')}</Button>
              <Button href={demoUrl(locale)} variant="secondary" external>{t('hero.ctaDemo')}</Button>
              <Button href="#modules" variant="secondary">{t('hero.ctaExplore')}</Button>
            </div>
          </div>
          <div className="mt-8 max-w-5xl mx-auto"><EcosystemHero /></div>
        </div>
      </section>

      {/* Modules */}
      <Section id="modules" tone="alt">
        <Heading badge={t('modules.badge')} title={t('modules.title')} lead={t('modules.lead')} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {MODULES.map((x) => <ModuleCard key={x.key} moduleKey={x.key} />)}
        </div>
      </Section>

      {/* Showcase: alternating real screens */}
      <Section>
        <div className="space-y-12 sm:space-y-14">
          {show.map((s, i) => (
            <div key={s.t} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                <p className="text-xs font-semibold tracking-widest uppercase text-cyan-400">{s.badge}</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">{s.t}</h2>
                <p className="mt-3 text-slate-300 leading-relaxed">{s.d}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {s.p.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />{p}</li>)}
                </ul>
                <Link href={`${base}/platform/${s.href}`} className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:gap-2 transition-all">{lm}<span className="sr-only">: {s.t}</span> <ArrowRight size={14} aria-hidden="true" /></Link>
              </div>
              <div className="min-w-0">{visuals[i]}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Capabilities: open grid, no boxes */}
      <Section tone="alt">
        <Heading badge={t('capabilities.badge')} title={t('capabilities.title')} />
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {caps.map((c, i) => {
            const Icon = CAP_ICONS[i];
            return (
              <div key={c.t} className="flex gap-4 border-t border-white/10 pt-5">
                <Icon size={22} className="mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div><h3 className="font-semibold text-white">{c.t}</h3><p className="mt-1 text-sm text-slate-400 leading-relaxed">{c.d}</p></div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <Heading badge={t('flow.badge')} title={t('flow.title')} center />
        <FlowRow nodes={flow} icons={[Cpu, Server, Headphones]} />
      </Section>

      {/* Solutions */}
      <Section tone="alt">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading badge={t('solutions.badge')} title={t('solutions.title')} lead={t('solutions.lead')} />
          <div className="mb-10"><Button href={`${base}/solutions`} variant="secondary">{t('solutions.cta')}</Button></div>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solItems.slice(0, 6).map((s, n) => (
            <li key={s.t}>
              <Link href={`${base}/solutions#${SOLUTION_IDS[n]}`} className="group relative block overflow-hidden rounded-2xl border border-white/10">
                <Image src={`/illustrations/solution-${SOLUTION_IDS[n]}.webp`} alt="" aria-hidden="true" width={1400} height={787} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#020208] via-[#020208]/80 to-transparent px-4 pb-3 pt-12 text-base font-semibold text-white">{s.t}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2">
          {solItems.slice(6).map((s, n) => <li key={s.t}><Link href={`${base}/solutions#${SOLUTION_IDS[n + 6]}`} className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors">{s.t}</Link></li>)}
        </ul>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <Heading title={t('faq.title')} />
          <Faq items={faq} />
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('cta.title')}</h2>
          <p className="mt-3 mx-auto max-w-2xl text-slate-300">{t('cta.text')}</p>
          <div className="mt-6"><Button href={`${base}/contact`}>{t('cta.btn')}</Button></div>
        </div>
      </Section>
    </>
  );
}
