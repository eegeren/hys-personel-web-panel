import { HRDashboardListItem } from '@/api/hr';

interface DataTableProps {
  title: string;
  rows?: HRDashboardListItem[];
  emptyMessage: string;
  badgeClassName?: string;
  loading?: boolean;
}

const DataTable = ({ title, rows = [], emptyMessage, badgeClassName = 'text-slate-600 bg-slate-100', loading }: DataTableProps) => {
  const renderSkeleton = () => (
    <tbody>
      {Array.from({ length: 4 }).map((_, idx) => (
        <tr key={idx} className="animate-pulse border-b border-slate-100 last:border-0">
          <td className="px-4 py-4">
            <div className="h-3 w-32 rounded-full bg-slate-100" />
          </td>
          <td className="px-4 py-4">
            <div className="h-3 w-20 rounded-full bg-slate-100" />
          </td>
          <td className="px-4 py-4">
            <div className="h-3 w-24 rounded-full bg-slate-100" />
          </td>
        </tr>
      ))}
    </tbody>
  );

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white/80 shadow-[0_30px_60px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="text-xs text-slate-500">Toplam {rows.length.toLocaleString('tr-TR')} kayit</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClassName}`}>
          {rows.length}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-600">
          <thead>
            <tr className="text-xs uppercase tracking-widest text-slate-400">
              <th className="px-4 py-3 font-medium">Personel</th>
              <th className="px-4 py-3 font-medium">Lokasyon</th>
              <th className="px-4 py-3 font-medium">Bilgi</th>
            </tr>
          </thead>
          {loading ? (
            renderSkeleton()
          ) : rows.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-sm text-slate-400">
                  {emptyMessage}
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {rows.map((row, idx) => {
                const fullName = [row.ad, row.soyad].filter(Boolean).join(' ').trim() || `Kayit ${idx + 1}`;
                const location = row.sube ?? row.departman ?? 'Bilgi yok';
                const info = row.saat ?? row.aciklama ?? row.pozisyon ?? row.departman ?? '-';

                return (
                  <tr key={`${fullName}-${idx}`} className="border-b border-slate-100 last:border-0">
                    <td className="px-4 py-4">
                      <p className="font-semibold text-slate-800">{fullName}</p>
                      {row.pozisyon && <p className="text-xs text-slate-400">{row.pozisyon}</p>}
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm text-slate-600">{location}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-slate-700">{info}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

export default DataTable;
