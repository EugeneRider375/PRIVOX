import { useTranslations } from 'next-intl';

const STYLE: Record<string, string> = {
  available: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  firstRelease: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  tested: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
  testing: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  partial: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  planned: 'text-slate-300 border-slate-400/30 bg-slate-400/10',
};

export default function StatusBadge({ status }: { status: string }) {
  const t = useTranslations('status');
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STYLE[status] ?? STYLE.planned}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {t(status)}
    </span>
  );
}
