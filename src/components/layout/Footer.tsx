import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import PrivoxBrandIcon from './PrivoxBrandIcon';
import { APP_URL, MODULES, demoUrl, appPage, isEnglishOnly } from '@/lib/site';

export default function Footer() {
  const t = useTranslations('footer');
  const n = useTranslations('nav');
  const locale = useLocale();
  const base = `/${locale}`;
  return (
    <footer className="border-t border-white/10 bg-[#020208] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2"><PrivoxBrandIcon className="h-8 w-8" /><span className="font-bold text-white">PRIVOX</span></div>
          <p className="mt-3 max-w-sm text-sm text-slate-400">{t('description')}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white mb-3">{t('platform')}</h2>
          <ul className="space-y-2 text-sm text-slate-400">
            {MODULES.map((m) => <li key={m.slug}><Link className="hover:text-cyan-300" href={`${base}/platform/${m.slug}`}>{n(m.key)}</Link></li>)}
            <li><Link className="hover:text-cyan-300" href={`${base}/solutions`}>{n('solutions')}</Link></li>
            <li><Link className="hover:text-cyan-300" href={`${base}/devices`}>{n('devices')}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white mb-3">{t('resources')}</h2>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a className="hover:text-cyan-300" href={demoUrl(locale)}>{n('liveDemo')}</a></li>
            <li><a className="hover:text-cyan-300" href={APP_URL}>{n('openApp')}</a></li>
            <li><a className="hover:text-cyan-300" href={appPage('business', locale)} {...(isEnglishOnly(locale) ? { hrefLang: 'en' } : {})}>{t('presentation')}{isEnglishOnly(locale) && ' (EN)'}</a></li>
            <li><a className="hover:text-cyan-300" href={appPage('gateway', locale)} {...(isEnglishOnly(locale) ? { hrefLang: 'en' } : {})}>{t('gateway')}{isEnglishOnly(locale) && ' (EN)'}</a></li>
            <li><Link className="hover:text-cyan-300" href={`${base}/contact`}>{n('contact')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 text-xs text-slate-400 flex flex-wrap justify-between gap-2">
        <span>{t('copyright')}</span><span>{t('note')}</span>
      </div>
    </footer>
  );
}
