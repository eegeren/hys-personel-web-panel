import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { DEFAULT_DATE_FORMAT, STORE_OPTIONS } from '@/config';
import SummaryCards from '@/components/SummaryCards';
import FilterBar from '@/components/FilterBar';

type LeaveStatus = 'Onaylandı' | 'Beklemede' | 'Reddedildi';

interface LeaveRequest {
  id: string;
  ad: string;
  soyad: string;
  store: string;
  type: string;
  start: string;
  end: string;
  status: LeaveStatus;
}

interface AbsenceRecord {
  id: string;
  ad: string;
  soyad: string;
  store: string;
  date: string;
  reason: string;
  status: 'Devam' | 'Yok';
}

const leaveRequests: LeaveRequest[] = [
  {
    id: 'L-001',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Bandırma HYS',
    type: 'Yıllık İzin',
    start: '2024-05-20',
    end: '2024-05-24',
    status: 'Onaylandı',
  },
  {
    id: 'L-002',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Biga HYS',
    type: 'Sağlık İzni',
    start: '2024-05-18',
    end: '2024-05-21',
    status: 'Beklemede',
  },
  {
    id: 'L-003',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Gönen HYS',
    type: 'Ücretsiz İzin',
    start: '2024-05-19',
    end: '2024-05-30',
    status: 'Onaylandı',
  },
  {
    id: 'L-004',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Bandırma HYS',
    type: 'Sağlık İzni',
    start: '2024-05-12',
    end: '2024-05-13',
    status: 'Reddedildi',
  },
];

const absenceRecords: AbsenceRecord[] = [
  {
    id: 'A-101',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Bandırma HYS',
    date: '2024-05-18',
    reason: 'Habersiz Yok',
    status: 'Yok',
  },
  {
    id: 'A-102',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Biga HYS',
    date: '2024-05-18',
    reason: 'Geçiş Talebi',
    status: 'Devam',
  },
  {
    id: 'A-103',
    ad: 'Sedef',
    soyad: 'Günay',
    store: 'Gönen HYS',
    date: '2024-05-17',
    reason: 'Habersiz Yok',
    status: 'Yok',
  },
];

const STATUS_OPTIONS: Array<{ label: string; value: LeaveStatus | 'all' }> = [
  { label: 'Tüm Durumlar', value: 'all' },
  { label: 'Onaylandı', value: 'Onaylandı' },
  { label: 'Beklemede', value: 'Beklemede' },
  { label: 'Reddedildi', value: 'Reddedildi' },
];

const leaveStatusStyles: Record<LeaveStatus, string> = {
  Onaylandı: 'bg-emerald-100 text-emerald-600',
  Beklemede: 'bg-amber-100 text-amber-600',
  Reddedildi: 'bg-rose-100 text-rose-600',
};

const absenceStatusStyles: Record<AbsenceRecord['status'], string> = {
  Devam: 'bg-emerald-100 text-emerald-600',
  Yok: 'bg-rose-100 text-rose-600',
};

const LeavePage = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs().format(DEFAULT_DATE_FORMAT));
  const [storeFilter, setStoreFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | 'all'>('all');

  const filteredLeaves = useMemo(() => {
    return leaveRequests.filter((leave) => {
      const sameMonth = dayjs(leave.start).isSame(selectedDate, 'month');
      const matchesStore = storeFilter === 'all' || leave.store === storeFilter;
      const matchesStatus = statusFilter === 'all' || leave.status === statusFilter;
      return sameMonth && matchesStore && matchesStatus;
    });
  }, [selectedDate, storeFilter, statusFilter]);

  const filteredAbsences = useMemo(() => {
    return absenceRecords.filter((record) => storeFilter === 'all' || record.store === storeFilter);
  }, [storeFilter]);

  const summaryCards = useMemo(() => {
    const approved = filteredLeaves.filter((leave) => leave.status === 'Onaylandı').length;
    const pending = filteredLeaves.filter((leave) => leave.status === 'Beklemede').length;
    const rejected = filteredLeaves.filter((leave) => leave.status === 'Reddedildi').length;
    return [
      { title: 'Planlanan İzin', value: filteredLeaves.length, subtitle: 'Bu ay içerisindeki izinler' },
      { title: 'Onaylanan', value: approved, subtitle: 'İK tarafından onaylandı' },
      { title: 'Bekleyen', value: pending, hint: 'Yönetici onayı bekleniyor' },
      { title: 'Reddedilen', value: rejected, subtitle: 'Son 30 gün içinde' },
    ];
  }, [filteredLeaves]);

  return (
    <section className="space-y-6">
      <FilterBar
        date={selectedDate}
        onDateChange={setSelectedDate}
        store={storeFilter}
        onStoreChange={setStoreFilter}
        stores={STORE_OPTIONS}
      >
        <div className="w-full">
          <label className="text-[11px] uppercase tracking-[0.3em] text-slate-400">Durum</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as LeaveStatus | 'all')}
            className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30 text-slate-900 transition"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="bg-white text-slate-900">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </FilterBar>
      <SummaryCards cards={summaryCards} />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="glass-panel border border-slate-100 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-lg font-semibold text-slate-900">İzin Talepleri</h3>
            <span className="chip bg-slate-100 text-slate-600">{filteredLeaves.length} kayıt</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-400">
                  <th className="py-2 font-medium">Personel</th>
                  <th className="py-2 font-medium">Tür</th>
                  <th className="py-2 font-medium">Tarih</th>
                  <th className="py-2 text-right font-medium">Durum</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-400">
                      Seçili filtreler için izin kaydı yok.
                    </td>
                  </tr>
                )}
                {filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="border-t border-slate-100">
                    <td className="py-3">
                      <p className="font-medium text-slate-900">
                        {leave.ad} {leave.soyad}
                      </p>
                      <p className="text-xs text-slate-500">{leave.store}</p>
                    </td>
                    <td className="py-3 text-slate-500">{leave.type}</td>
                    <td className="py-3 text-slate-500">
                      {dayjs(leave.start).format('DD MMM')} - {dayjs(leave.end).format('DD MMM')}
                    </td>
                    <td className="py-3 text-right">
                      <span className={`chip ${leaveStatusStyles[leave.status]}`}>
                        {leave.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="glass-panel border border-slate-100 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-lg font-semibold text-slate-900">Devamsızlık Günlüğü</h3>
            <span className="chip bg-slate-100 text-slate-600">{filteredAbsences.length} kayıt</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-transparent opacity-60 pointer-events-none" />
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-400">
                  <th className="py-2 font-medium">Personel</th>
                  <th className="py-2 font-medium">Şube</th>
                  <th className="py-2 font-medium">Tarih</th>
                  <th className="py-2 text-right font-medium">Durum</th>
                </tr>
              </thead>
              <tbody>
                {filteredAbsences.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-400">
                      Seçili mağaza için devamsızlık kaydı yok.
                    </td>
                  </tr>
                )}
                {filteredAbsences.map((record) => (
                  <tr key={record.id} className="border-t border-slate-100">
                    <td className="py-3">
                      <p className="font-medium text-slate-900">
                        {record.ad} {record.soyad}
                      </p>
                      <p className="text-xs text-slate-500">{record.reason}</p>
                    </td>
                    <td className="py-3 text-slate-500">{record.store}</td>
                    <td className="py-3 text-slate-500">{dayjs(record.date).format('DD MMM YYYY')}</td>
                    <td className="py-3 text-right">
                      <span className={`chip ${absenceStatusStyles[record.status]}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeavePage;
