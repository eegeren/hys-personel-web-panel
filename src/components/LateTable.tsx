import { CheckinReportRow } from '@/types';

interface LateTableProps {
  rows: CheckinReportRow[];
  loading?: boolean;
}

const LateTable = ({ rows, loading }: LateTableProps) => {
  return (
    <div className="glass-panel border border-slate-100 rounded-2xl p-5 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-lg font-semibold text-slate-900">Geç Gelenler</h3>
        <span className="chip bg-slate-100 text-brand-accent">{rows.length} kayıt</span>
      </div>
      <div className="overflow-x-auto relative z-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400">
              <th className="py-2 font-medium">Personel</th>
              <th className="py-2 font-medium">Şube</th>
              <th className="py-2 font-medium">Vardiya</th>
              <th className="py-2 font-medium">Giriş</th>
              <th className="py-2 font-medium text-right">Gecikme (dk)</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">
                  Yükleniyor...
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">
                  Bugün için gecikme kaydı yok.
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((row) => (
                <tr
                  key={`${row.insan_id}-${row.magaza_kodu}`}
                  className="border-t border-slate-100 hover:bg-slate-50 transition"
                >
                  <td className="py-3 font-medium text-slate-900">
                    {row.ad} {row.soyad}
                  </td>
                  <td className="py-3 text-slate-500">{row.sube_adi}</td>
                  <td className="py-3 text-slate-500">{row.vardiya_baslangic}</td>
                  <td className="py-3 text-slate-500">{row.giris_saati ?? '—'}</td>
                  <td className="py-3 text-right">
                    <span className="chip bg-brand-accent/15 text-brand-accent">
                      {row.gec_kalma_dk} dk
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LateTable;
