export type Stat = {
  value: string;
  label: string;
  source?: string;
};

export default function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5"
        >
          <p className="text-3xl font-bold text-green">{stat.value}</p>
          <p className="mt-2 text-sm leading-snug text-slate-600">{stat.label}</p>
          {stat.source && <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">{stat.source}</p>}
        </div>
      ))}
    </div>
  );
}
