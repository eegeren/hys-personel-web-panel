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
    <div className="bg-brand-card border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-end">
      <div className="flex-1 w-full">
        <label className="text-xs uppercase tracking-wide text-white/50">Tarih</label>
        <input
          type="date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-white"
        />
      </div>
      <div className="flex-1 w-full">
        <label className="text-xs uppercase tracking-wide text-white/50">Mağaza</label>
        <select
          value={store}
          onChange={(e) => onStoreChange(e.target.value)}
          className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-white"
        >
          {stores.map((item) => (
            <option key={item.value} value={item.value} className="bg-brand-card text-white">
              {item.label}
            </option>
          ))}
        </select>
      </div>
      {children && <div className="flex-1 w-full">{children}</div>}
      {onRefresh && (
        <button
          onClick={onRefresh}
          className="w-full md:w-auto px-6 py-2 rounded-xl bg-brand-accent text-black font-semibold hover:bg-brand-accentHover transition"
        >
          Yenile
        </button>
      )}
    </div>
  );
};

export default FilterBar;
