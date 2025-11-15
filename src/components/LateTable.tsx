import { CheckinReportRow } from '@/types';

interface LateTableProps {
  rows: CheckinReportRow[];
  loading?: boolean;
}

const LateTable = ({ rows, loading }: LateTableProps) => {
  return (
    <div className="bg-brand-card border border-white/5 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Geç Gelenler</h3>
        <span className="text-sm text-white/50">{rows.length} kayıt</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-white/50">
              <th className="py-2">Personel</th>
              <th className="py-2">Şube</th>
              <th className="py-2">Vardiya</th>
              <th className="py-2">Giriş</th>
              <th className="py-2 text-right">Gecikme (dk)</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-white/40">
                  Yükleniyor...
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-white/40">
                  Bugün için gecikme kaydı yok.
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((row) => (
                <tr key={`${row.insan_id}-${row.magaza_kodu}`} className="border-t border-white/5">
                  <td className="py-3 font-medium">
                    {row.ad} {row.soyad}
                  </td>
                  <td className="py-3 text-white/70">{row.sube_adi}</td>
                  <td className="py-3 text-white/70">{row.vardiya_baslangic}</td>
                  <td className="py-3 text-white/70">{row.giris_saati ?? '—'}</td>
                  <td className="py-3 text-right text-brand-accent font-semibold">
                    {row.gec_kalma_dk}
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
