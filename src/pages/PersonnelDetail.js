import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { usePersonnel } from '@/hooks/usePersonnel';
import PersonSearch from '@/components/PersonSearch';
import PersonDrawer from '@/components/PersonDrawer';
import ErrorBanner from '@/components/ErrorBanner';
const createMockHistory = () => {
    // Backend tarafı hazır olana kadar son 30 günü pseudo veriden oluşturuyoruz.
    return Array.from({ length: 10 }).map((_, index) => {
        const date = dayjs().subtract(index, 'day').format('YYYY-MM-DD');
        const statuses = ['zamanında', 'geç', 'gelmedi'];
        const durum = statuses[Math.floor(Math.random() * statuses.length)];
        return { tarih: date, durum };
    });
};
const PersonnelDetailPage = () => {
    const [query, setQuery] = useState('');
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedPerson, setSelectedPerson] = useState(null);
    const { data: personnel, loading, error, refetch } = usePersonnel();
    const filtered = useMemo(() => {
        if (!query)
            return personnel.slice(0, 100);
        const q = query.toLowerCase();
        return personnel.filter((person) => {
            return (person.tc?.includes(q) ||
                `${person.ad} ${person.soyad}`.toLowerCase().includes(q));
        });
    }, [personnel, query]);
    const handleSelect = (person) => {
        setSelectedPerson({ ...person, son30GunYoklama: createMockHistory() });
        setDrawerOpen(true);
    };
    return (_jsxs("section", { className: "space-y-6", children: [error && _jsx(ErrorBanner, { message: error }), _jsx("div", { className: "flex justify-end", children: _jsx("button", { onClick: refetch, className: "px-4 py-2 rounded-xl bg-brand-accent text-black font-semibold", children: "Yenile" }) }), _jsx(PersonSearch, { query: query, onQueryChange: setQuery, people: filtered, onSelect: handleSelect, loading: loading }), _jsx(PersonDrawer, { person: selectedPerson ?? undefined, open: drawerOpen, onClose: () => setDrawerOpen(false) })] }));
};
export default PersonnelDetailPage;
