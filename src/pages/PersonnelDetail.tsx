import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Person, PersonSummary } from '@/types';
import { usePersonnel } from '@/hooks/usePersonnel';
import PersonSearch from '@/components/PersonSearch';
import PersonDrawer from '@/components/PersonDrawer';
import ErrorBanner from '@/components/ErrorBanner';

const createMockHistory = () => {
  // Backend tarafı hazır olana kadar son 30 günü pseudo veriden oluşturuyoruz.
  return Array.from({ length: 10 }).map((_, index) => {
    const date = dayjs().subtract(index, 'day').format('YYYY-MM-DD');
    const statuses: PersonSummary['son30GunYoklama'][number]['durum'][] = ['zamanında', 'geç', 'gelmedi'];
    const durum = statuses[Math.floor(Math.random() * statuses.length)];
    return { tarih: date, durum };
  });
};

const PersonnelDetailPage = () => {
  const [query, setQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<PersonSummary | null>(null);

  const { data: personnel, loading, error, refetch } = usePersonnel();

  const filtered = useMemo(() => {
    if (!query) return personnel.slice(0, 100);
    const q = query.toLowerCase();
    return personnel.filter((person) => {
      return (
        person.tc?.includes(q) ||
        `${person.ad} ${person.soyad}`.toLowerCase().includes(q)
      );
    });
  }, [personnel, query]);

  const handleSelect = (person: Person) => {
    setSelectedPerson({ ...person, son30GunYoklama: createMockHistory() });
    setDrawerOpen(true);
  };

  return (
    <section className="space-y-6">
      {error && <ErrorBanner message={error} />}
      <div className="flex justify-end">
        <button
          onClick={refetch}
          className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold shadow shadow-slate-900/30 hover:bg-slate-800 transition"
        >
          Yenile
        </button>
      </div>
      <PersonSearch
        query={query}
        onQueryChange={setQuery}
        people={filtered}
        onSelect={handleSelect}
        loading={loading}
      />
      <PersonDrawer person={selectedPerson ?? undefined} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </section>
  );
};

export default PersonnelDetailPage;
