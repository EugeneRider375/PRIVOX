import { useTranslations } from 'next-intl';
import Illustration from './Illustration';

/** Hero: concept illustration of the whole ecosystem; the screens carry real PRIVOX screenshots. */
export default function EcosystemHero() {
  const t = useTranslations('home.eco');
  const c = useTranslations('common');
  const a = useTranslations('alt');
  const labels = ['radio', 'dispatcher', 'phone', 'nfc', 'gateway', 'iot'] as const;
  return (
    <div role="group" aria-label={a('ecosystem')}>
      <Illustration name="hero-ecosystem" alt={a('hero')} priority sizes="(min-width:1024px) 1024px, 100vw" />
      <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-slate-200">
        {labels.map((k) => <li key={k} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />{t(k)}</li>)}
      </ul>
      <p className="mt-2 text-center text-xs text-slate-400">{c('illustrationNote')}</p>
    </div>
  );
}
