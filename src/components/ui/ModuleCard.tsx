import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Radio, Map, ShieldCheck, Activity } from 'lucide-react';
import { MODULES } from '@/lib/site';

const ICON = { communication: Radio, dispatch: Map, patrol: ShieldCheck, iot: Activity } as const;

export default function ModuleCard({ moduleKey }: { moduleKey: (typeof MODULES)[number]['key'] }) {
  const t = useTranslations('modules');
  const c = useTranslations('common');
  const locale = useLocale();
  const m = MODULES.find((x) => x.key === moduleKey)!;
  const Icon = ICON[moduleKey];
  const points = t.raw(`${moduleKey}.points`) as string[];
  return (
    <Link href={`/${locale}/platform/${m.slug}`} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-cyan-400/40 hover:bg-white/[0.05] transition-colors" style={{ borderTop: `2px solid ${m.color}` }}>
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${m.color}1f`, color: m.color }}><Icon size={22} aria-hidden="true" /></span>
        {moduleKey === 'iot' && <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-xs font-medium text-slate-200">{t('iot.status')}</span>}
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">PRIVOX {t(`${moduleKey}.name`)}</h3>
      <p className="mt-2 text-sm text-slate-300">{t(`${moduleKey}.short`)}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
        {points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />{p}</li>)}
      </ul>
      <span className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-medium text-cyan-300 group-hover:gap-2 transition-all">{c('learnMore')} <ArrowRight size={14} aria-hidden="true" /></span>
    </Link>
  );
}
