import Link from 'next/link';

export default function Button({ href, children, variant = 'primary', external }: { href: string; children: React.ReactNode; variant?: 'primary' | 'secondary'; external?: boolean }) {
  const cls = variant === 'primary'
    ? 'bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-800 hover:to-blue-800 text-white'
    : 'border border-white/20 text-slate-100 hover:border-cyan-400/60 hover:text-cyan-300';
  const base = `inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${cls}`;
  return external
    ? <a href={href} className={base} target="_blank" rel="noopener noreferrer">{children}</a>
    : <Link href={href} className={base}>{children}</Link>;
}
