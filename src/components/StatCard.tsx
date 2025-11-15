import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  gradientFrom: string;
  gradientTo: string;
  icon: ReactNode;
}

const StatCard = ({ title, value, subtitle, gradientFrom, gradientTo, icon }: StatCardProps) => {
  const formattedValue = typeof value === 'number' ? value.toLocaleString('tr-TR') : value;

  return (
    <div className="rounded-2xl border border-white/40 bg-white/80 p-5 shadow-[0_15px_45px_rgba(15,23,42,0.08)] ring-1 ring-slate-100 backdrop-blur">
      <div className="flex items-center gap-4">
        <div
          className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-inner shadow-black/30 bg-gradient-to-br ${gradientFrom} ${gradientTo}`}
        >
          {icon}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{title}</p>
          <p className="text-3xl font-bold text-slate-900">{formattedValue}</p>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
