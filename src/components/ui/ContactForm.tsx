'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

const TOPICS = ['general', 'demo', 'pilot', 'partnership', 'integration', 'other'] as const;
type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;

export default function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const params = useSearchParams();
  const initial = params.get('topic');
  const [topic, setTopic] = useState<string>(TOPICS.includes(initial as never) ? (initial as string) : 'general');
  const [f, setF] = useState({ name: '', company: '', email: '', message: '', consent: false, website: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'test' | 'error' | 'rate' | 'confirm'>('idle')
  const [attempt, setAttempt] = useState(0);
  const [openedAt, setOpenedAt] = useState(0);
  useEffect(() => setOpenedAt(Date.now()), []);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!f.name.trim()) e.name = t('required');
    if (!f.email.trim()) e.email = t('required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = t('invalidEmail');
    if (!f.message.trim()) e.message = t('required');
    else if (f.message.trim().length < 10) e.message = t('tooShort');
    if (!f.consent) e.consent = t('needConsent');
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setState('sending');
    const n = attempt + 1;
    setAttempt(n);
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, topic, locale, elapsed: Date.now() - openedAt, attempt: n }),
      });
      // The server reports test mode explicitly; it must never look like a real delivery.
      const j = r.ok ? await r.json().catch(() => ({})) : {};
      setState(r.ok ? (j.dryRun ? 'test' : 'ok') : r.status === 429 ? 'rate' : r.status === 409 ? 'confirm' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'test') {
    return <div role="status" className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-6 text-amber-100">{t('testDone')}</div>;
  }
  if (state === 'ok') {
    return <div role="status" className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-6 text-emerald-100">{t('success')}</div>;
  }

  const field = 'w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none';
  const err = (k: keyof Errors) => errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-red-300">{errors[k]}</p>;

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {process.env.NEXT_PUBLIC_CONTACT_TEST_MODE === 'true' && <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-sm text-amber-200">{t('testMode')}</p>}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1 block text-sm text-slate-300">{t('name')}</label>
          <input id="c-name" className={field} value={f.name} maxLength={100} autoComplete="name" required
            aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} onChange={(e) => setF({ ...f, name: e.target.value })} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="c-company" className="mb-1 block text-sm text-slate-300">{t('company')}</label>
          <input id="c-company" className={field} value={f.company} maxLength={120} autoComplete="organization" onChange={(e) => setF({ ...f, company: e.target.value })} />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1 block text-sm text-slate-300">{t('email')}</label>
          <input id="c-email" type="email" className={field} value={f.email} maxLength={200} autoComplete="email" required
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} onChange={(e) => setF({ ...f, email: e.target.value })} />
          {err('email')}
        </div>
        <div>
          <label htmlFor="c-topic" className="mb-1 block text-sm text-slate-300">{t('topic')}</label>
          <select id="c-topic" className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {TOPICS.map((k) => <option key={k} value={k} className="bg-slate-900">{t(`topics.${k}`)}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1 block text-sm text-slate-300">{t('message')}</label>
        <textarea id="c-message" rows={6} className={field} value={f.message} maxLength={4000} placeholder={t('messageHint')} required
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} onChange={(e) => setF({ ...f, message: e.target.value })} />
        {err('message')}
      </div>

      {/* Honeypot: invisible to people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} /></label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-slate-300">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-cyan-500" checked={f.consent}
            aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-err' : undefined} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
          <span>{t('consent')} <Link href={`/${locale}/privacy`} className="text-cyan-300 underline" target="_blank">{t('privacyLink')}</Link>.</span>
        </label>
        {err('consent')}
      </div>

      {Object.keys(errors).length > 0 && <p className="text-sm text-red-300" role="alert">{t('errorValidation')}</p>}
      {state === 'error' && <p className="text-sm text-red-300" role="alert">{t('errorGeneric')}</p>}
      {state === 'confirm' && <p className="text-sm text-amber-200" role="alert">{t('confirmAgain')}</p>}
      {state === 'rate' && <p className="text-sm text-red-300" role="alert">{t('errorRate')}</p>}

      <button type="submit" disabled={state === 'sending'}
        className="rounded-lg bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-800 hover:to-blue-800 px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {state === 'sending' ? t('sending') : t('send')}
      </button>
    </form>
  );
}
