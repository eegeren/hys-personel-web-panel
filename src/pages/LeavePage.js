import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { DEFAULT_DATE_FORMAT, STORE_OPTIONS } from '@/config';
import SummaryCards from '@/components/SummaryCards';
import FilterBar from '@/components/FilterBar';
const leaveRequests = [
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
const absenceRecords = [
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
const STATUS_OPTIONS = [
    { label: 'Tüm Durumlar', value: 'all' },
    { label: 'Onaylandı', value: 'Onaylandı' },
    { label: 'Beklemede', value: 'Beklemede' },
    { label: 'Reddedildi', value: 'Reddedildi' },
];
const LeavePage = () => {
    const [selectedDate, setSelectedDate] = useState(dayjs().format(DEFAULT_DATE_FORMAT));
    const [storeFilter, setStoreFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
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
    return (_jsxs("section", { className: "space-y-6", children: [_jsx(FilterBar, { date: selectedDate, onDateChange: setSelectedDate, store: storeFilter, onStoreChange: setStoreFilter, stores: STORE_OPTIONS, children: _jsxs("div", { className: "w-full", children: [_jsx("label", { className: "text-xs uppercase tracking-wide text-white/50", children: "Durum" }), _jsx("select", { value: statusFilter, onChange: (e) => setStatusFilter(e.target.value), className: "mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-white", children: STATUS_OPTIONS.map((option) => (_jsx("option", { value: option.value, className: "bg-brand-card text-white", children: option.label }, option.value))) })] }) }), _jsx(SummaryCards, { cards: summaryCards }), _jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-4", children: [_jsxs("div", { className: "bg-brand-card border border-white/5 rounded-2xl p-4", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h3", { className: "text-lg font-semibold", children: "\u0130zin Talepleri" }), _jsxs("span", { className: "text-sm text-white/50", children: [filteredLeaves.length, " kay\u0131t"] })] }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { children: _jsxs("tr", { className: "text-left text-white/50", children: [_jsx("th", { className: "py-2", children: "Personel" }), _jsx("th", { className: "py-2", children: "T\u00FCr" }), _jsx("th", { className: "py-2", children: "Tarih" }), _jsx("th", { className: "py-2 text-right", children: "Durum" })] }) }), _jsxs("tbody", { children: [filteredLeaves.length === 0 && (_jsx("tr", { children: _jsx("td", { colSpan: 4, className: "py-6 text-center text-white/50", children: "Se\u00E7ili filtreler i\u00E7in izin kayd\u0131 yok." }) })), filteredLeaves.map((leave) => (_jsxs("tr", { className: "border-t border-white/5", children: [_jsxs("td", { className: "py-3", children: [_jsxs("p", { className: "font-medium", children: [leave.ad, " ", leave.soyad] }), _jsx("p", { className: "text-xs text-white/50", children: leave.store })] }), _jsx("td", { className: "py-3 text-white/70", children: leave.type }), _jsxs("td", { className: "py-3 text-white/70", children: [dayjs(leave.start).format('DD MMM'), " - ", dayjs(leave.end).format('DD MMM')] }), _jsx("td", { className: "py-3 text-right", children: _jsx("span", { className: "inline-flex px-3 py-1 rounded-full text-xs font-semibold", style: {
                                                                    backgroundColor: leave.status === 'Onaylandı'
                                                                        ? 'rgba(16,185,129,0.2)'
                                                                        : leave.status === 'Beklemede'
                                                                            ? 'rgba(251,191,36,0.2)'
                                                                            : 'rgba(248,113,113,0.2)',
                                                                    color: leave.status === 'Onaylandı'
                                                                        ? '#34d399'
                                                                        : leave.status === 'Beklemede'
                                                                            ? '#fbbf24'
                                                                            : '#f87171',
                                                                }, children: leave.status }) })] }, leave.id)))] })] }) })] }), _jsxs("div", { className: "bg-brand-card border border-white/5 rounded-2xl p-4", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h3", { className: "text-lg font-semibold", children: "Devams\u0131zl\u0131k G\u00FCnl\u00FC\u011F\u00FC" }), _jsxs("span", { className: "text-sm text-white/50", children: [filteredAbsences.length, " kay\u0131t"] })] }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { children: _jsxs("tr", { className: "text-left text-white/50", children: [_jsx("th", { className: "py-2", children: "Personel" }), _jsx("th", { className: "py-2", children: "\u015Eube" }), _jsx("th", { className: "py-2", children: "Tarih" }), _jsx("th", { className: "py-2 text-right", children: "Durum" })] }) }), _jsxs("tbody", { children: [filteredAbsences.length === 0 && (_jsx("tr", { children: _jsx("td", { colSpan: 4, className: "py-6 text-center text-white/50", children: "Se\u00E7ili ma\u011Faza i\u00E7in devams\u0131zl\u0131k kayd\u0131 yok." }) })), filteredAbsences.map((record) => (_jsxs("tr", { className: "border-t border-white/5", children: [_jsxs("td", { className: "py-3", children: [_jsxs("p", { className: "font-medium", children: [record.ad, " ", record.soyad] }), _jsx("p", { className: "text-xs text-white/50", children: record.reason })] }), _jsx("td", { className: "py-3 text-white/70", children: record.store }), _jsx("td", { className: "py-3 text-white/70", children: dayjs(record.date).format('DD MMM YYYY') }), _jsx("td", { className: "py-3 text-right", children: _jsx("span", { className: "inline-flex px-3 py-1 rounded-full text-xs font-semibold", style: {
                                                                    backgroundColor: record.status === 'Yok' ? 'rgba(248,113,113,0.2)' : 'rgba(16,185,129,0.2)',
                                                                    color: record.status === 'Yok' ? '#f87171' : '#34d399',
                                                                }, children: record.status }) })] }, record.id)))] })] }) })] })] })] }));
};
export default LeavePage;
