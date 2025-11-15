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
    <div className="bg-brand-card border border-white/5 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Şube Bazlı Rapor</h3>
        <span className="text-sm text-white/50">{rows.length} şube</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-white/50">
              <th className="py-2">Şube</th>
              <th className="py-2">Toplam</th>
              <th className="py-2">Giriş</th>
              <th className="py-2">Geç</th>
              <th className="py-2">Gelmedi</th>
              <th className="py-2">İlk Giriş</th>
              <th className="py-2">Son Çıkış</th>
              <th className="py-2 text-right">Detay</th>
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
                <td colSpan={8} className="py-6 text-center text-white/40">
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
                    <tr key={row.magaza_kodu} className="border-t border-white/5">
                      <td className="py-3">
                        <p className="font-medium">{row.sube_adi}</p>
                        <p className="text-xs text-white/50">#{row.magaza_kodu}</p>
                      </td>
                      <td className="py-3">{row.toplam_personel}</td>
                      <td className="py-3 text-brand-accent font-semibold">{row.giris_yapan}</td>
                      <td className="py-3">{row.gec_gelen}</td>
                      <td className="py-3">{row.gelmeyen}</td>
                      <td className="py-3">{row.ilk_giris ?? '—'}</td>
                      <td className="py-3">{row.son_cikis ?? '—'}</td>
                      <td className="py-3 text-right">
                        <button
                          className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs"
                          onClick={() => onToggle(row.magaza_kodu)}
                        >
                          {isExpanded ? 'Kapat' : 'Detay'}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-white/5">
                        <td colSpan={8} className="p-4">
                          <div className="space-y-4">
                            <p className="text-sm text-white/70">
                              {row.sube_adi} için bugünkü personel hareketleri
                            </p>
                            {shiftState && (
                              <div className="text-xs text-white/60">
                                {shiftState.loading && <p>Vardiya bilgisi yükleniyor...</p>}
                                {!shiftState.loading && shiftState.error && <p>{shiftState.error}</p>}
                                {!shiftState.loading && !shiftState.error && shiftState.ranges.length > 0 && (
                                  <ul className="flex flex-wrap gap-2">
                                    {shiftState.ranges.map((range) => (
                                      <li
                                        key={`${range.sube_kodu}-${range.vardiya_baslama}`}
                                        className="px-3 py-1 rounded-full bg-brand-card text-white"
                                      >
                                        {range.vardiya_baslama} - {range.vardiya_bitis}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}
                            <div className="overflow-x-auto">
                              <table className="w-full text-xs md:text-sm">
                                <thead>
                                  <tr className="text-left text-white/50">
                                    <th className="py-2">Personel</th>
                                    <th className="py-2">Durum</th>
                                    <th className="py-2">Vardiya</th>
                                    <th className="py-2">Giriş</th>
                                    <th className="py-2">Gecikme</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {detailRows.map((detail) => (
                                    <tr key={detail.insan_id} className="border-t border-white/5">
                                      <td className="py-2">
                                        {detail.ad} {detail.soyad}
                                      </td>
                                      <td className="py-2 capitalize">{detail.durum}</td>
                                      <td className="py-2">{detail.vardiya_baslangic}</td>
                                      <td className="py-2">{detail.giris_saati ?? '—'}</td>
                                      <td className="py-2">{detail.gec_kalma_dk}</td>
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
