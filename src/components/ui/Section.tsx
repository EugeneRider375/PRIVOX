export function Section({ children, id, tone }: { children: React.ReactNode; id?: string; tone?: 'alt' }) {
  return (
    <section id={id} className={`px-4 sm:px-6 lg:px-8 py-12 sm:py-16 ${tone === 'alt' ? 'bg-white/[0.02] border-y border-white/5' : ''}`}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}

export function Heading({ title, lead, center, as: Tag = 'h2' }: { title: string; lead?: string; center?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <div className={`mb-8 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <Tag className="text-2xl sm:text-4xl font-bold text-white leading-tight">{title}</Tag>
      {lead && <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">{lead}</p>}
    </div>
  );
}
