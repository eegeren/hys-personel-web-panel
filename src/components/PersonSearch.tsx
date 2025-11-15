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
    <div className="bg-brand-card border border-white/5 rounded-2xl">
      <div className="p-4 border-b border-white/5">
        <label className="text-xs uppercase tracking-wide text-white/50">TC / Ad Soyad</label>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Aramak istediğiniz personeli yazın"
          className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-brand-accent"
        />
      </div>
      <div className="max-h-[500px] overflow-y-auto divide-y divide-white/5">
        {loading && <p className="p-4 text-white/50">Yükleniyor...</p>}
        {!loading && people.length === 0 && <p className="p-4 text-white/50">Eşleşen personel bulunamadı.</p>}
        {!loading &&
          people.map((person) => (
            <button
              key={person.insan_id}
              onClick={() => onSelect(person)}
              className="w-full text-left px-4 py-3 hover:bg-white/5 transition"
            >
              <p className="font-medium">
                {person.ad} {person.soyad}
              </p>
              <p className="text-xs text-white/50">TC: {person.tc}</p>
              <p className="text-xs text-white/40">Şube: {person.sube}</p>
            </button>
          ))}
      </div>
    </div>
  );
};

export default PersonSearch;
