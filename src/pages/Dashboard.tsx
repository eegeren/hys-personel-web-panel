import { useCallback, useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { fetchHRDashboard, HRDashboardData } from '@/api/hr';
import StatCard from '@/components/StatCard';
import DataTable from '@/components/DataTable';
import ErrorBanner from '@/components/ErrorBanner';

const DashboardPage = () => {
  const [data, setData] = useState<HRDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await fetchHRDashboard();
      setData(response);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Veriler alinirken beklenmeyen hata olustu.';
      setError(message);
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const stats = useMemo(
    () => [
      {
        title: 'Toplam Personel',
        value: data?.toplam_personel ?? '--',
        subtitle: 'Aktif kayit',
        gradientFrom: 'from-sky-500',
        gradientTo: 'to-indigo-500',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 0c-4.42 0-8 2.015-8 4.5V21h16v-4.5c0-2.485-3.58-4.5-8-4.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        title: 'Izinli Personel',
        value: data?.izinli_sayisi ?? '--',
        subtitle: 'Gunluk izinler',
        gradientFrom: 'from-amber-400',
        gradientTo: 'to-orange-500',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M12 5v14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        title: 'Gec Gelenler',
        value: data?.gec_gelen_sayisi ?? '--',
        subtitle: 'Vardiyada gec kalan',
        gradientFrom: 'from-rose-500',
        gradientTo: 'to-pink-500',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 7v5l3 2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 21a9 9 0 1 1 9-9 9 9 0 0 1-9 9Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        ),
      },
      {
        title: 'Giris Bildirmeyen',
        value: data?.giris_bildirmeyen_sayisi ?? '--',
        subtitle: 'Sisteme giris yok',
        gradientFrom: 'from-slate-700',
        gradientTo: 'to-slate-900',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 6v6l4 2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 13a8 8 0 1 1-8-9v0a8 8 0 0 1 8 9Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
    ],
    [data]
  );

  const snapshotDate = data?.tarih ? dayjs(data.tarih).format('DD MMM YYYY') : '';

  const handleRefresh = () => {
    loadData(true);
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Insan Kaynaklari</p>
          <h1 className="text-3xl font-semibold text-slate-900">Gunluk Durum Panosu</h1>
          {snapshotDate && <p className="text-sm text-slate-500">Veriler {snapshotDate} tarihine aittir.</p>}
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/40 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            onClick={handleRefresh}
            disabled={loading || refreshing}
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
            {refreshing || loading ? 'Veriler Yenileniyor' : 'Verileri Yenile'}
          </button>
        </div>
      </div>

      {error && <ErrorBanner message={error} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-inner shadow-white/40"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-slate-100" />
                  <div className="flex-1 space-y-3">
                    <div className="h-3 w-24 rounded-full bg-slate-100" />
                    <div className="h-7 w-16 rounded-full bg-slate-100" />
                  </div>
                </div>
              </div>
            ))
          : stats.map((card) => (
              <StatCard
                key={card.title}
                title={card.title}
                value={card.value}
                subtitle={card.subtitle}
                gradientFrom={card.gradientFrom}
                gradientTo={card.gradientTo}
                icon={card.icon}
              />
            ))}
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <DataTable
          title="Izinli Personeller"
          rows={data?.izinli_listesi}
          emptyMessage="Bugun icin izinli personel bulunmuyor."
          badgeClassName="text-amber-700 bg-amber-100"
          loading={loading}
        />
        <DataTable
          title="Gec Gelenler"
          rows={data?.gec_gelen_listesi}
          emptyMessage="Bugun gec gelen kaydi yok."
          badgeClassName="text-rose-700 bg-rose-100"
          loading={loading}
        />
        <DataTable
          title="Giris Bildirmeyenler"
          rows={data?.giris_bildirmeyen_listesi}
          emptyMessage="Tum personel giris bildirdi."
          badgeClassName="text-slate-700 bg-slate-200"
          loading={loading}
        />
      </div>
    </section>
  );
};

export default DashboardPage;
