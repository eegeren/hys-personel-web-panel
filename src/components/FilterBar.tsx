import { ReactNode } from 'react';

interface FilterBarProps {
  date: string;
  onDateChange: (value: string) => void;
  store: string;
  onStoreChange: (value: string) => void;
  stores: Array<{ label: string; value: string }>;
  onRefresh?: () => void;
  children?: ReactNode;
}

const FilterBar = ({
  date,
  onDateChange,
  store,
  onStoreChange,
  stores,
  onRefresh,
  children,
}: FilterBarProps) => {
  return (
    <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-end relative overflow-hidden">
      <div className="absolute inset-0 rounded-2xl border border-slate-100 pointer-events-none" />
      <div className="flex-1 w-full relative z-10">
        <label className="text-[11px] uppercase tracking-[0.3em] text-slate-400">Tarih</label>
        <input
          type="date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30 transition"
        />
      </div>
      <div className="flex-1 w-full relative z-10">
        <label className="text-[11px] uppercase tracking-[0.3em] text-slate-400">Mağaza</label>
        <select
          value={store}
          onChange={(e) => onStoreChange(e.target.value)}
          className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30 text-slate-900 transition"
        >
          {stores.map((item) => (
            <option key={item.value} value={item.value} className="bg-white text-slate-900">
              {item.label}
            </option>
          ))}
        </select>
      </div>
      {children && <div className="flex-1 w-full relative z-10">{children}</div>}
      {onRefresh && (
        <button
          onClick={onRefresh}
          className="w-full md:w-auto px-6 py-2 rounded-xl bg-slate-900 text-white font-semibold shadow shadow-slate-900/30 hover:bg-slate-800 transition relative z-10"
        >
          Yenile
        </button>
      )}
    </div>
  );
};

export default FilterBar;
