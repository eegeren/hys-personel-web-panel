import { Fragment } from 'react';
import { CheckinReportRow, ShiftRange, StoreAggregate } from '@/types';
import LoadingSkeleton from './LoadingSkeleton';

interface ShiftState {
  loading: boolean;
  ranges: ShiftRange[];
  error?: string | null;
}

interface StoreReportTableProps {
  rows: StoreAggregate[];
  expandedStore?: string | null;
  onToggle: (storeCode: string) => void;
  detailsMap: Record<string, CheckinReportRow[]>;
  loading?: boolean;
  shiftInfo?: Record<string, ShiftState>;
}

const StoreReportTable = ({
  rows,
  expandedStore,
  onToggle,
  detailsMap,
  loading,
  shiftInfo = {},
}: StoreReportTableProps) => {
  return (
    <div className="glass-panel border border-slate-100 rounded-2xl p-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(147,197,253,0.15),_transparent_50%)] pointer-events-none" />
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-lg font-semibold text-slate-900">Şube Bazlı Rapor</h3>
        <span className="chip bg-slate-100 text-slate-600">{rows.length} şube</span>
      </div>
      <div className="overflow-x-auto relative z-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400">
              <th className="py-2 font-medium">Şube</th>
              <th className="py-2 font-medium">Toplam</th>
              <th className="py-2 font-medium">Giriş</th>
              <th className="py-2 font-medium">Geç</th>
              <th className="py-2 font-medium">Gelmedi</th>
              <th className="py-2 font-medium">İlk Giriş</th>
              <th className="py-2 font-medium">Son Çıkış</th>
              <th className="py-2 text-right font-medium">Detay</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={8} className="py-6">
                  <LoadingSkeleton lines={4} />
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={8} className="py-6 text-center text-slate-400">
                  Gösterilecek kayıt yok.
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((row) => {
                const isExpanded = expandedStore === row.magaza_kodu;
                const detailRows = detailsMap[row.magaza_kodu] ?? [];
                const shiftState = shiftInfo[row.magaza_kodu];
                return (
                  <Fragment key={row.magaza_kodu}>
                    <tr
                      key={row.magaza_kodu}
                      className="border-t border-slate-100 hover:bg-slate-50 transition"
                    >
                      <td className="py-3">
                        <p className="font-medium text-slate-900">{row.sube_adi}</p>
                        <p className="text-xs text-slate-400">#{row.magaza_kodu}</p>
                      </td>
                      <td className="py-3 text-slate-700">{row.toplam_personel}</td>
                      <td className="py-3 text-brand-accent font-semibold">{row.giris_yapan}</td>
                      <td className="py-3 text-slate-700">{row.gec_gelen}</td>
                      <td className="py-3 text-slate-700">{row.gelmeyen}</td>
                      <td className="py-3 text-slate-500">{row.ilk_giris ?? '—'}</td>
                      <td className="py-3 text-slate-500">{row.son_cikis ?? '—'}</td>
                      <td className="py-3 text-right">
                        <button
                          className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs border border-slate-800 transition shadow shadow-slate-900/20"
                          onClick={() => onToggle(row.magaza_kodu)}
                        >
                          {isExpanded ? 'Kapat' : 'Detay'}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-slate-50">
                        <td colSpan={8} className="p-4 bg-white rounded-2xl border border-slate-100">
                          <div className="space-y-4">
                            <p className="text-sm text-slate-600">
                              {row.sube_adi} için bugünkü personel hareketleri
                            </p>
                            {shiftState && (
                              <div className="text-xs text-slate-500">
                                {shiftState.loading && <p>Vardiya bilgisi yükleniyor...</p>}
                                {!shiftState.loading && shiftState.error && <p>{shiftState.error}</p>}
                                {!shiftState.loading && !shiftState.error && shiftState.ranges.length > 0 && (
                                  <ul className="flex flex-wrap gap-2">
                                    {shiftState.ranges.map((range) => (
                                      <li
                                        key={`${range.sube_kodu}-${range.vardiya_baslama}`}
                                        className="chip bg-slate-100 text-slate-700"
                                      >
                                        {range.vardiya_baslama} - {range.vardiya_bitis}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}
                            <div className="overflow-x-auto">
                              <table className="w-full text-xs md:text-sm text-slate-700">
                                <thead>
                                  <tr className="text-left text-slate-400">
                                    <th className="py-2 font-medium">Personel</th>
                                    <th className="py-2 font-medium">Durum</th>
                                    <th className="py-2 font-medium">Vardiya</th>
                                    <th className="py-2 font-medium">Giriş</th>
                                    <th className="py-2 font-medium">Gecikme</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {detailRows.map((detail) => (
                                    <tr key={detail.insan_id} className="border-t border-slate-100">
                                      <td className="py-2 font-medium text-slate-900">
                                        {detail.ad} {detail.soyad}
                                      </td>
                                      <td className="py-2 capitalize">
                                        <span className="chip bg-slate-100 text-slate-600">
                                          {detail.durum}
                                        </span>
                                      </td>
                                      <td className="py-2 text-slate-500">{detail.vardiya_baslangic}</td>
                                      <td className="py-2 text-slate-500">{detail.giris_saati ?? '—'}</td>
                                      <td className="py-2 text-slate-500">{detail.gec_kalma_dk}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StoreReportTable;
