import { Plus } from 'lucide-react';

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((i) => (
        <details key={i.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-slate-100 [&::-webkit-details-marker]:hidden">
            {i.q}
            <Plus size={18} className="shrink-0 text-cyan-400 transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{i.a}</p>
        </details>
      ))}
    </div>
  );
}
