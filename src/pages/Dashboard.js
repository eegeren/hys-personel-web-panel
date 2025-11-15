import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { DEFAULT_DATE_FORMAT, STORE_OPTIONS } from '@/config';
import { usePersonnel } from '@/hooks/usePersonnel';
import { useCheckins } from '@/hooks/useCheckins';
import SummaryCards from '@/components/SummaryCards';
import FilterBar from '@/components/FilterBar';
import StoreChart from '@/components/StoreChart';
import LateTable from '@/components/LateTable';
import ErrorBanner from '@/components/ErrorBanner';
import LoadingSkeleton from '@/components/LoadingSkeleton';
const DashboardPage = () => {
    const [selectedDate, setSelectedDate] = useState(dayjs().format(DEFAULT_DATE_FORMAT));
    const [selectedStore, setSelectedStore] = useState('all');
    const { data: personnel, loading: personnelLoading, error: personnelError, refetch: refetchPersonnel, } = usePersonnel();
    const { data: checkins, loading: checkinsLoading, error: checkinsError, refetch: refetchCheckins, } = useCheckins(selectedDate, selectedStore);
    const totalPersonnel = personnel.length;
    // Günlük özet kartları için istatistikleri check-in listesinden hesaplıyoruz.
    const summary = useMemo(() => {
        const checkedIn = checkins.filter((item) => item.durum !== 'gelmedi');
        const late = checkins.filter((item) => item.durum === 'geç');
        const absent = checkins.filter((item) => item.durum === 'gelmedi');
        return [
            {
                title: 'Toplam Personel',
                value: totalPersonnel,
                subtitle: 'Aktif kayıtlar',
            },
            {
                title: 'Bugün Giriş Yapan',
                value: checkedIn.length,
                subtitle: 'Tarih filtresine göre',
            },
            {
                title: 'Geç Gelen Sayısı',
                value: late.length,
                hint: 'Durum alanı "geç" olanlar',
            },
            {
                title: 'Hiç Gelmeyen',
                value: absent.length,
                subtitle: 'Durum alanı "gelmedi"',
            },
        ];
    }, [checkins, totalPersonnel]);
    const chartData = useMemo(() => {
        const grouped = new Map();
        checkins.forEach((row) => {
            if (row.durum === 'gelmedi')
                return;
            grouped.set(row.sube_adi, (grouped.get(row.sube_adi) ?? 0) + 1);
        });
        return Array.from(grouped.entries()).map(([name, value]) => ({ name, value }));
    }, [checkins]);
    const lateRows = useMemo(() => checkins.filter((row) => row.durum === 'geç'), [checkins]);
    const hasError = personnelError || checkinsError;
    const handleRefresh = () => {
        refetchPersonnel();
        refetchCheckins();
    };
    return (_jsxs("section", { className: "space-y-6", children: [hasError && _jsx(ErrorBanner, { message: hasError }), _jsx(FilterBar, { date: selectedDate, onDateChange: setSelectedDate, store: selectedStore, onStoreChange: setSelectedStore, stores: STORE_OPTIONS, onRefresh: handleRefresh }), personnelLoading || checkinsLoading ? (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4", children: Array.from({ length: 4 }).map((_, idx) => (_jsx("div", { className: "bg-brand-card rounded-2xl p-5 border border-white/5", children: _jsx(LoadingSkeleton, { lines: 3 }) }, idx))) })) : (_jsx(SummaryCards, { cards: summary })), _jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-4", children: [_jsx("div", { className: "xl:col-span-2", children: checkinsLoading ? (_jsx("div", { className: "bg-brand-card border border-white/5 rounded-2xl p-4 h-96", children: _jsx(LoadingSkeleton, { lines: 10 }) })) : (_jsx(StoreChart, { data: chartData })) }), _jsx(LateTable, { rows: lateRows, loading: checkinsLoading })] })] }));
};
export default DashboardPage;
