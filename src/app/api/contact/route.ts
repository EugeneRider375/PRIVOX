import { NextResponse } from 'next/server';

// Server-only configuration (never sent to the browser):
//   CONTACT_TO      two recipient addresses separated by a comma
//   CONTACT_FROM    verified sender, e.g. "PRIVOX site <noreply@your-domain>"
//   RESEND_API_KEY  mail service key
//   CONTACT_DRY_RUN=true  test mode: validates and "accepts" without sending anything
// No inquiry is stored and no personal data is written to logs.

const TOPICS = ['general', 'demo', 'pilot', 'partnership', 'integration', 'other'];
const SUBJECT = 'PRIVOX — новое обращение с сайта';
// Best-effort limiter in memory. Every serverless instance has its own counters, so it only slows down a single
// client; a shared limit (Vercel Firewall rate-limit rule or a store with expiry) is described in docs/CONTACT_FORM_OPS_RU.md.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const LIMIT = 4;
const TOTAL_LIMIT = 40; // all visitors together per window, per instance
let totalHits: number[] = [];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');
const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ');

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED !== 'true') return NextResponse.json({ error: 'disabled' }, { status: 404 });

  // Origin is absent for same-origin GET-less navigations in some browsers; when present it must parse and match the host.
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (origin) {
    let originHost = '';
    try { originHost = new URL(origin).host; } catch { /* "null" or garbage */ }
    if (!originHost || !host || originHost !== host) return NextResponse.json({ error: 'origin' }, { status: 403 });
  }

  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k); // do not keep old addresses
  totalHits = totalHits.filter((t) => now - t < WINDOW);
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT || totalHits.length >= TOTAL_LIMIT) return NextResponse.json({ error: 'rate' }, { status: 429 });
  hits.set(ip, [...recent, now]);
  totalHits.push(now);

  let raw: unknown;
  try { raw = await req.json(); } catch { return NextResponse.json({ error: 'bad' }, { status: 400 }); }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return NextResponse.json({ error: 'bad' }, { status: 400 });
  const b = raw as Record<string, unknown>;

  // Spam: a filled honeypot gets "ok" so bots learn nothing.
  if (clean(b.website, 50)) return NextResponse.json({ ok: true });
  // A very fast submission is not dropped (browser autofill is fast too): the person is asked to confirm once more.
  if (!(Number(b.elapsed) >= 3000) && !(Number(b.attempt) >= 2)) return NextResponse.json({ error: 'confirm' }, { status: 409 });

  const name = oneLine(clean(b.name, 100)), company = oneLine(clean(b.company, 120)), email = oneLine(clean(b.email, 200)), message = clean(b.message, 4000);
  const topic = TOPICS.includes(String(b.topic)) ? String(b.topic) : 'other';
  const locale = ['en', 'fr', 'de', 'ru'].includes(String(b.locale)) ? String(b.locale) : 'en';
  if (!name || message.length < 10 || !EMAIL.test(email) || b.consent !== true) {
    return NextResponse.json({ error: 'validation' }, { status: 422 });
  }

  const text = [
    `Date: ${new Date().toISOString()}`,
    `Language: ${locale}`,
    `Name: ${name}`,
    `Company: ${company || '-'}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    'Consent to processing: given',
    '',
    'Message:',
    message,
  ].join('\n');

  // Test mode counts as accepted so the interface can be reviewed. Nothing is sent or logged.
  if (process.env.CONTACT_DRY_RUN === 'true') return NextResponse.json({ ok: true, dryRun: true });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  // Exactly two different valid recipient addresses are required; anything else is a configuration error.
  const to = [...new Set((CONTACT_TO || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean))];
  if (!RESEND_API_KEY || !CONTACT_FROM || to.length !== 2 || !to.every((x) => EMAIL.test(x)) || (CONTACT_TO || '').split(',').filter((x) => x.trim()).length !== 2) return NextResponse.json({ error: 'not-configured' }, { status: 503 });

  let r: Response;
  try {
    r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: CONTACT_FROM, to, reply_to: email, subject: SUBJECT, text }),
    });
  } catch {
    return NextResponse.json({ error: 'delivery' }, { status: 502 });
  }
  // Success is shown to the visitor only after the mail service has accepted the message.
  if (!r.ok) { console.error('[contact] mail service refused the message, status', r.status); return NextResponse.json({ error: 'delivery' }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
