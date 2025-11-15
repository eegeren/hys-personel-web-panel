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
    ad: 'Ayşe',
    soyad: 'Yıldız',
    store: 'Bandırma HYS',
    type: 'Yıllık İzin',
    start: '2024-05-20',
    end: '2024-05-24',
    status: 'Onaylandı',
  },
  {
    id: 'L-002',
    ad: 'Mehmet',
    soyad: 'Öz',
    store: 'Biga HYS',
    type: 'Sağlık İzni',
    start: '2024-05-18',
    end: '2024-05-21',
    status: 'Beklemede',
  },
  {
    id: 'L-003',
    ad: 'Elif',
    soyad: 'Demir',
    store: 'Gönen HYS',
    type: 'Ücretsiz İzin',
    start: '2024-05-19',
    end: '2024-05-30',
    status: 'Onaylandı',
  },
  {
    id: 'L-004',
    ad: 'Can',
    soyad: 'Aksoy',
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
    ad: 'Zeynep',
    soyad: 'Çelik',
    store: 'Bandırma HYS',
    date: '2024-05-18',
    reason: 'Habersiz Yok',
    status: 'Yok',
  },
  {
    id: 'A-102',
    ad: 'Hakan',
    soyad: 'Yılmaz',
    store: 'Biga HYS',
    date: '2024-05-18',
    reason: 'Geçiş Talebi',
    status: 'Devam',
  },
  {
    id: 'A-103',
    ad: 'Derya',
    soyad: 'Kurt',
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
          <label className="text-xs uppercase tracking-wide text-white/50">Durum</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as LeaveStatus | 'all')}
            className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-white"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="bg-brand-card text-white">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </FilterBar>
      <SummaryCards cards={summaryCards} />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-brand-card border border-white/5 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">İzin Talepleri</h3>
            <span className="text-sm text-white/50">{filteredLeaves.length} kayıt</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-white/50">
                  <th className="py-2">Personel</th>
                  <th className="py-2">Tür</th>
                  <th className="py-2">Tarih</th>
                  <th className="py-2 text-right">Durum</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-white/50">
                      Seçili filtreler için izin kaydı yok.
                    </td>
                  </tr>
                )}
                {filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="border-t border-white/5">
                    <td className="py-3">
                      <p className="font-medium">
                        {leave.ad} {leave.soyad}
                      </p>
                      <p className="text-xs text-white/50">{leave.store}</p>
                    </td>
                    <td className="py-3 text-white/70">{leave.type}</td>
                    <td className="py-3 text-white/70">
                      {dayjs(leave.start).format('DD MMM')} - {dayjs(leave.end).format('DD MMM')}
                    </td>
                    <td className="py-3 text-right">
                      <span
                        className="inline-flex px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor:
                            leave.status === 'Onaylandı'
                              ? 'rgba(16,185,129,0.2)'
                              : leave.status === 'Beklemede'
                              ? 'rgba(251,191,36,0.2)'
                              : 'rgba(248,113,113,0.2)',
                          color:
                            leave.status === 'Onaylandı'
                              ? '#34d399'
                              : leave.status === 'Beklemede'
                              ? '#fbbf24'
                              : '#f87171',
                        }}
                      >
                        {leave.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-brand-card border border-white/5 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Devamsızlık Günlüğü</h3>
            <span className="text-sm text-white/50">{filteredAbsences.length} kayıt</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-white/50">
                  <th className="py-2">Personel</th>
                  <th className="py-2">Şube</th>
                  <th className="py-2">Tarih</th>
                  <th className="py-2 text-right">Durum</th>
                </tr>
              </thead>
              <tbody>
                {filteredAbsences.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-white/50">
                      Seçili mağaza için devamsızlık kaydı yok.
                    </td>
                  </tr>
                )}
                {filteredAbsences.map((record) => (
                  <tr key={record.id} className="border-t border-white/5">
                    <td className="py-3">
                      <p className="font-medium">
                        {record.ad} {record.soyad}
                      </p>
                      <p className="text-xs text-white/50">{record.reason}</p>
                    </td>
                    <td className="py-3 text-white/70">{record.store}</td>
                    <td className="py-3 text-white/70">{dayjs(record.date).format('DD MMM YYYY')}</td>
                    <td className="py-3 text-right">
                      <span
                        className="inline-flex px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: record.status === 'Yok' ? 'rgba(248,113,113,0.2)' : 'rgba(16,185,129,0.2)',
                          color: record.status === 'Yok' ? '#f87171' : '#34d399',
                        }}
                      >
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
