import { ArrowDown, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** Horizontal process / data-flow diagram: icon circles joined by dashed connectors. */
export default function FlowRow({ nodes, icons, color = '#22d3ee', numbered }: { nodes: { t: string; d: string }[]; icons: LucideIcon[]; color?: string; numbered?: boolean }) {
  return (
    <ol className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-2">
      {nodes.map((n, i) => {
        const Icon = icons[i];
        return (
          <li key={n.t} className="flex md:flex-1 flex-col md:flex-row md:items-start">
            <div className="flex md:flex-1 md:flex-col md:items-center md:text-center gap-4 md:gap-3">
              <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border" style={{ borderColor: `${color}66`, background: `${color}14`, color }}>
                <Icon size={24} aria-hidden="true" />
                {numbered && <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-[#030712] border text-[10px] font-mono" style={{ borderColor: `${color}66` }}>{i + 1}</span>}
              </span>
              <div className="min-w-0 md:max-w-[15rem]">
                <h3 className="font-semibold text-white">{n.t}</h3>
                <p className="mt-1 text-sm text-slate-400 leading-relaxed">{n.d}</p>
              </div>
            </div>
            {i < nodes.length - 1 && (
              <span className="hidden md:flex items-center pt-4 text-slate-400" aria-hidden="true"><ArrowRight size={20} /></span>
            )}
            {i < nodes.length - 1 && <span className="md:hidden ml-5 my-1 text-slate-600" aria-hidden="true"><ArrowDown size={18} /></span>}
          </li>
        );
      })}
    </ol>
  );
}
