'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import PrivoxBrandIcon from './PrivoxBrandIcon';
import { APP_URL, LOCALES, MODULES, demoUrl } from '@/lib/site';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const rest = pathname.replace(/^\/(en|fr|de|ru)/, '');
  const base = `/${locale}`;

  const links = [
    ...MODULES.map((m) => ({ href: `${base}/platform/${m.slug}`, label: t(m.key) })),
    { href: `${base}/solutions`, label: t('solutions') },
    { href: `${base}/devices`, label: t('devices') },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#030712]/85 backdrop-blur">
      <nav className="max-w-[90rem] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center gap-4 xl:gap-5 whitespace-nowrap" aria-label={t('main')}>
        <Link href={base} className="flex items-center gap-2 shrink-0" aria-label={t('home')}>
          <PrivoxBrandIcon className="h-8 w-8" />
          <span className="font-bold tracking-wide text-white">PRIVOX</span>
        </Link>

        <ul className="hidden xl:flex items-center gap-4 2xl:gap-5 text-sm text-slate-300">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`hover:text-cyan-300 ${pathname.startsWith(l.href) ? 'text-cyan-300' : ''}`}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden xl:flex items-center gap-3 2xl:gap-4 text-sm">
          <a href={demoUrl(locale)} className="text-slate-300 hover:text-cyan-300" target="_blank" rel="noopener noreferrer">{t('liveDemo')}</a>
          <a href={APP_URL} className="hidden 2xl:inline text-slate-300 hover:text-cyan-300" target="_blank" rel="noopener noreferrer">{t('openApp')}</a>
          <ul className="flex items-center gap-1 text-xs" aria-label={t('language')}>
            {LOCALES.map((l) => (
              <li key={l}>
                <Link href={`/${l}${rest}`} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}
                  className={`px-1.5 py-1 rounded uppercase ${l === locale ? 'text-cyan-300 bg-cyan-400/10' : 'text-slate-400 hover:text-white'}`}>{l}</Link>
              </li>
            ))}
          </ul>
          <Link href={`${base}/contact`} className="shrink-0 rounded-lg bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-800 hover:to-blue-800 px-4 py-2 font-semibold text-white hover:from-cyan-400 hover:to-blue-500">{t('contactUs')}</Link>
        </div>

        <button ref={btn} className="ml-auto xl:hidden p-2 text-slate-200" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={t('menu')}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="xl:hidden max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#030712] px-4 py-4 space-y-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded px-2 py-3 text-slate-200">{l.label}</Link>
          ))}
          <a href={demoUrl(locale)} className="block rounded px-2 py-3 text-slate-200">{t('liveDemo')}</a>
          <a href={APP_URL} className="block rounded px-2 py-3 text-slate-200">{t('openApp')}</a>
          <div className="flex gap-2 py-2">
            {LOCALES.map((l) => (
              <Link key={l} href={`/${l}${rest}`} onClick={() => setOpen(false)} lang={l}
                className={`px-3 py-2 rounded text-xs uppercase ${l === locale ? 'bg-cyan-400/10 text-cyan-300' : 'text-slate-400'}`}>{l}</Link>
            ))}
          </div>
          <Link href={`${base}/contact`} onClick={() => setOpen(false)} className="block text-center rounded-lg bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-800 hover:to-blue-800 px-4 py-3 font-semibold text-white">{t('contactUs')}</Link>
        </div>
      )}
    </header>
  );
}
