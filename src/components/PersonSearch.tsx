import { Person } from '@/types';

interface PersonSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  people: Person[];
  onSelect: (person: Person) => void;
  loading?: boolean;
}

const PersonSearch = ({ query, onQueryChange, people, onSelect, loading }: PersonSearchProps) => {
  return (
    <div className="glass-panel border border-slate-100 rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-white/80">
        <label className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
          TC / Ad Soyad
        </label>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Aramak istediğiniz personeli yazın"
          className="mt-2 w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-slate-900 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30"
        />
      </div>
      <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-100 bg-white/60">
        {loading && <p className="p-4 text-slate-500">Yükleniyor...</p>}
        {!loading && people.length === 0 && <p className="p-4 text-slate-500">Eşleşen personel bulunamadı.</p>}
        {!loading &&
          people.map((person) => (
            <button
              key={person.insan_id}
              onClick={() => onSelect(person)}
              className="w-full text-left px-4 py-3 hover:bg-slate-50 transition"
            >
              <p className="font-medium text-slate-900">
                {person.ad} {person.soyad}
              </p>
              <p className="text-xs text-slate-500">TC: {person.tc}</p>
              <p className="text-xs text-slate-400">Şube: {person.sube}</p>
            </button>
          ))}
      </div>
    </div>
  );
};

export default PersonSearch;
