export default function Specs({ rows }: { rows: { k: string; v: string }[] }) {
  return (
    <dl className="divide-y divide-white/10 border-y border-white/10">
      {rows.map((r) => (
        <div key={r.k} className="grid grid-cols-3 gap-4 py-3 text-sm">
          <dt className="text-slate-400">{r.k}</dt>
          <dd className="col-span-2 text-slate-100">{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}
