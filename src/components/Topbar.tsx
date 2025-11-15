import dayjs from 'dayjs';

interface TopbarProps {
  onMenuClick?: () => void;
  onRefresh?: () => void;
  lastUpdatedLabel?: string;
  loading?: boolean;
}

const Topbar = ({ onMenuClick, onRefresh, lastUpdatedLabel, loading }: TopbarProps) => {
  const formattedDate = dayjs().format('DD MMM YYYY, dddd');

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-50/80 backdrop-blur-xl">
      <div className="flex flex-wrap items-center gap-4 px-4 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm"
            aria-label="Menuyu ac"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Bugun</p>
            <p className="font-semibold text-slate-900">{formattedDate}</p>
          </div>
        </div>

        <div className="flex-1" />

        {lastUpdatedLabel && (
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs text-slate-500 shadow-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <span>Guncellendi: {lastUpdatedLabel}</span>
          </div>
        )}

        {onRefresh && (
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
            onClick={onRefresh}
            disabled={loading}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 4v6h6M20 20v-6h-6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20 9.5a8 8 0 0 0-13.66-4.95M4 14.5A8 8 0 0 0 17.66 19.45"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span>{loading ? 'Yukleniyor' : 'Yenile'}</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Topbar;
