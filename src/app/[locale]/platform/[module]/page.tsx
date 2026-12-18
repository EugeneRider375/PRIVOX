import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { Users, Phone, Siren, MapPin, MessageSquare, ClipboardList, FileText, SlidersHorizontal, Radio, Map, Headphones, Server, Smartphone, Tag, Route, ScanLine, Monitor, Thermometer, Activity, BatteryCharging, Signal, Cpu, Bell, ShieldCheck, QrCode, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Section, Heading } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import StatusBadge from '@/components/ui/StatusBadge';
import FlowRow from '@/components/ui/FlowRow';
import Faq from '@/components/ui/Faq';
import Specs from '@/components/ui/Specs';
import ScreenFrame from '@/components/ui/ScreenFrame';
import Shot from '@/components/ui/Shot';
import Illustration from '@/components/ui/Illustration';
import { LOCALES, MODULES } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

type P = { params: Promise<{ locale: string; module: string }> };
const find = (slug: string) => MODULES.find((m) => m.slug === slug);

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => MODULES.map((m) => ({ locale, module: m.slug })));
}
export async function generateMetadata({ params }: P) {
  const { locale, module } = await params;
  const m = find(module);
  return m ? pageMeta(locale, m.key, `/platform/${m.slug}`) : {};
}

const FEATURE_ICONS: Record<string, LucideIcon[]> = {
  communication: [Users, Phone, Smartphone, Siren, MapPin, MessageSquare, Radio, SlidersHorizontal],
  dispatch: [Map, Headphones, Siren, ClipboardList, FileText, SlidersHorizontal, ShieldCheck, QrCode],
  patrol: [Tag, Route, ScanLine, Smartphone, MapPin, FileText],
  iot: [Thermometer, Activity, Bell, MapPin, BatteryCharging, Settings],
};
const FLOW_ICONS: Record<string, LucideIcon[]> = {
  communication: [Radio, Cpu, Users],
  dispatch: [Users, Server, Monitor],
  patrol: [Settings, Route, ScanLine, Monitor],
  iot: [Thermometer, Signal, Server, Bell],
};

const ILL: Record<string, 'communication' | 'dispatch' | 'patrol' | 'iot'> = { communication: 'communication', dispatch: 'dispatch', patrol: 'patrol', iot: 'iot' };

/** Real interface screenshots for the "In the product" section. IoT has none yet. */
function Product({ k, a }: { k: string; a: (key: string) => string }) {
  if (k === 'communication')
    return <div className="flex items-end justify-center gap-8"><Shot name="radio" alt={a('shotRadio')} className="w-[42%] max-w-[260px]" /><Shot name="phone" alt={a('shotPhone')} className="w-[30%] max-w-[170px]" /></div>;
  if (k === 'dispatch')
    return <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[2fr_1fr]"><ScreenFrame src="/screens/map.webp" alt={a('shotMap')} /><div className="flex justify-center"><Shot name="tasks" alt={a('shotTasks')} className="w-[60%] max-w-[210px]" /></div></div>;
  if (k === 'patrol') return <div className="mx-auto max-w-4xl"><ScreenFrame src="/screens/patrol-checkpoints.webp" alt={a('shotPatrol')} /></div>;
  return null;
}

export default async function ModulePage({ params }: P) {
  const { module } = await params;
  const mod = find(module);
  if (!mod) notFound();
  const locale = await getLocale();
  const t = await getTranslations('modules');
  const c = await getTranslations('common');
  const a = await getTranslations('alt');
  const k = mod.key;
  const features = t.raw(`${k}.features`) as { t: string; d: string }[];
  const diagram = t.raw(`${k}.diagram`) as { title: string; lead: string; nodes: { t: string; d: string }[] };
  const spec = t.raw(`${k}.spec`) as { k: string; v: string }[];
  const faq = t.raw(`${k}.faq`) as { q: string; a: string }[];
  const roadmap = k === 'iot' ? (t.raw('iot.roadmap') as { t: string; s: string }[]) : null;
  const icons = FEATURE_ICONS[k];

  return (
    <>
      <section className="relative px-4 sm:px-6 lg:px-8 pt-10 pb-10 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: mod.color }}>{t(`${k}.tag`)}</span>
            <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white">{t(`${k}.title`)}</h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed">{t(`${k}.lead`)}</p>
            <div className="mt-6"><Button href={`/${locale}/contact`}>{c('ctaProject')}</Button></div>
          </div>
          <div className="min-w-0"><Illustration name={ILL[k]} alt={a(ILL[k])} priority caption={c(k === 'communication' || k === 'dispatch' ? 'illustrationNote' : 'illustrationOnly')} /></div>
        </div>
      </section>

      <Section tone="alt">
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = icons[i];
            return (
              <div key={f.t} className="flex gap-4 border-t border-white/10 pt-5">
                <Icon size={22} className="mt-0.5 shrink-0" style={{ color: mod.color }} aria-hidden="true" />
                <div><h2 className="font-semibold text-white">{f.t}</h2><p className="mt-1 text-sm text-slate-400 leading-relaxed">{f.d}</p></div>
              </div>
            );
          })}
        </div>
      </Section>

      {Product({ k, a }) && (
        <Section>
          <Heading title={c('inProductTitle')} lead={c('inProductNote')} center />
          <Product k={k} a={a} />
        </Section>
      )}

      <Section tone={Product({ k, a }) ? 'alt' : undefined}>
        <Heading title={diagram.title} lead={diagram.lead || undefined} center />
        <FlowRow nodes={diagram.nodes} icons={FLOW_ICONS[k]} color={mod.color} numbered={k === 'patrol'} />
      </Section>

      {roadmap && (
        <Section tone="alt">
          <Heading title={c('roadmapTitle')} lead={c('statusLegend')} />
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {roadmap.map((r) => (
              <li key={r.t} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="text-sm text-slate-200">{r.t}</span><StatusBadge status={r.s} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone={roadmap || Product({ k, a }) ? undefined : 'alt'}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div><Heading title={c('specsTitle')} /><Specs rows={spec} /></div>
          <div><Heading title={c('faqTitle')} /><Faq items={faq} /></div>
        </div>
      </Section>

      <Section>
        <div className="text-center"><Button href={`/${locale}/contact`}>{c('ctaProject')}</Button></div>
      </Section>
    </>
  );
}
