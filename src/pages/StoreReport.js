import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { DEFAULT_DATE_FORMAT, STORE_OPTIONS } from '@/config';
import { usePersonnel } from '@/hooks/usePersonnel';
import { useCheckins } from '@/hooks/useCheckins';
import { fetchShiftToday } from '@/api/hys';
import FilterBar from '@/components/FilterBar';
import StoreReportTable from '@/components/StoreReportTable';
import ErrorBanner from '@/components/ErrorBanner';
const CATEGORY_OPTIONS = [
    { label: 'Tüm Roller', value: 'all' },
    { label: 'Beyaz Eşya', value: 'white' },
    { label: 'Küçük Ev Aletleri', value: 'small' },
];
const normalizeRole = (text) => text
    ?.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') ?? '';
const detectCategory = (person) => {
    if (!person)
        return 'other';
    const roleText = `${normalizeRole(person.unvan)} ${normalizeRole(person.gorev)}`;
    if (roleText.includes('beyaz'))
        return 'white';
    if (roleText.includes('kucuk') || roleText.includes('ev alet'))
        return 'small';
    return 'other';
};
const matchesCategory = (filter, category) => filter === 'all' || filter === category;
const StoreReportPage = () => {
    const [selectedDate, setSelectedDate] = useState(dayjs().format(DEFAULT_DATE_FORMAT));
    const [storeFilter, setStoreFilter] = useState('all');
    const [expandedStore, setExpandedStore] = useState(null);
    const [shiftInfo, setShiftInfo] = useState({});
    const [categoryFilter, setCategoryFilter] = useState('all');
    const { data: personnel, error: personnelError, refetch: refetchPersonnel } = usePersonnel();
    const { data: checkins, loading, error: checkinsError, refetch: refetchCheckins, } = useCheckins(selectedDate, 'all');
    const personnelById = useMemo(() => {
        const map = new Map();
        personnel.forEach((person) => map.set(person.insan_id, person));
        return map;
    }, [personnel]);
    const personnelPerStore = useMemo(() => {
        const map = new Map();
        personnel.forEach((person) => {
            const entry = map.get(person.sube) ?? { total: 0, white: 0, small: 0 };
            entry.total += 1;
            const category = detectCategory(person);
            if (category === 'white')
                entry.white += 1;
            if (category === 'small')
                entry.small += 1;
            map.set(person.sube, entry);
        });
        return map;
    }, [personnel]);
    const getStoreHeadcount = (storeName) => {
        const entry = personnelPerStore.get(storeName);
        if (!entry)
            return 0;
        if (categoryFilter === 'white')
            return entry.white;
        if (categoryFilter === 'small')
            return entry.small;
        return entry.total;
    };
    const detailMap = useMemo(() => {
        const grouped = {};
        checkins.forEach((row) => {
            const person = personnelById.get(row.insan_id);
            const category = detectCategory(person);
            if (!matchesCategory(categoryFilter, category))
                return;
            if (!grouped[row.magaza_kodu])
                grouped[row.magaza_kodu] = [];
            grouped[row.magaza_kodu].push(row);
        });
        return grouped;
    }, [checkins, personnelById, categoryFilter]);
    const storeAggregates = useMemo(() => {
        // Her mağaza için giriş/geç/gelmedi sayılarını ve ilk/son giriş saatlerini topluyoruz.
        const map = new Map();
        checkins.forEach((row) => {
            const person = personnelById.get(row.insan_id);
            const category = detectCategory(person);
            if (!matchesCategory(categoryFilter, category))
                return;
            const entry = map.get(row.magaza_kodu) ?? {
                magaza_kodu: row.magaza_kodu,
                sube_adi: row.sube_adi,
                toplam_personel: getStoreHeadcount(row.sube_adi),
                giris_yapan: 0,
                gec_gelen: 0,
                gelmeyen: 0,
                ilk_giris: row.giris_saati ?? undefined,
                son_cikis: row.giris_saati ?? undefined,
            };
            entry.toplam_personel = getStoreHeadcount(row.sube_adi);
            if (row.durum !== 'gelmedi') {
                entry.giris_yapan += 1;
                if (!entry.ilk_giris || (row.giris_saati && row.giris_saati < entry.ilk_giris)) {
                    entry.ilk_giris = row.giris_saati ?? entry.ilk_giris;
                }
                if (!entry.son_cikis || (row.giris_saati && row.giris_saati > entry.son_cikis)) {
                    entry.son_cikis = row.giris_saati ?? entry.son_cikis;
                }
            }
            if (row.durum === 'geç')
                entry.gec_gelen += 1;
            if (row.durum === 'gelmedi')
                entry.gelmeyen += 1;
            map.set(row.magaza_kodu, entry);
        });
        return Array.from(map.values()).sort((a, b) => b.giris_yapan - a.giris_yapan);
    }, [checkins, personnelPerStore, categoryFilter, personnelById]);
    const filteredRows = useMemo(() => {
        if (storeFilter === 'all')
            return storeAggregates;
        return storeAggregates.filter((row) => row.sube_adi === storeFilter);
    }, [storeAggregates, storeFilter]);
    const handleToggle = async (storeCode) => {
        setExpandedStore((prev) => (prev === storeCode ? null : storeCode));
        if (!shiftInfo[storeCode]) {
            setShiftInfo((prev) => ({ ...prev, [storeCode]: { loading: true, ranges: [] } }));
            try {
                const ranges = await fetchShiftToday(storeCode);
                setShiftInfo((prev) => ({ ...prev, [storeCode]: { loading: false, ranges } }));
            }
            catch (err) {
                setShiftInfo((prev) => ({
                    ...prev,
                    [storeCode]: {
                        loading: false,
                        ranges: [],
                        error: err instanceof Error ? err.message : 'Vardiya bilgisi alınamadı',
                    },
                }));
            }
        }
    };
    const handleRefresh = () => {
        refetchPersonnel();
        refetchCheckins();
    };
    const errorMessage = personnelError || checkinsError;
    return (_jsxs("section", { className: "space-y-6", children: [errorMessage && _jsx(ErrorBanner, { message: errorMessage }), _jsx(FilterBar, { date: selectedDate, onDateChange: setSelectedDate, store: storeFilter, onStoreChange: setStoreFilter, stores: STORE_OPTIONS, onRefresh: handleRefresh, children: _jsxs("div", { className: "w-full", children: [_jsx("label", { className: "text-xs uppercase tracking-wide text-white/50", children: "Rol / Kategori" }), _jsx("select", { value: categoryFilter, onChange: (e) => setCategoryFilter(e.target.value), className: "mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-white", children: CATEGORY_OPTIONS.map((option) => (_jsx("option", { value: option.value, className: "bg-brand-card text-white", children: option.label }, option.value))) })] }) }), _jsx(StoreReportTable, { rows: filteredRows, expandedStore: expandedStore, onToggle: handleToggle, detailsMap: detailMap, loading: loading, shiftInfo: shiftInfo })] }));
};
export default StoreReportPage;
