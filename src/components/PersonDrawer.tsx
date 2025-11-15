import clsx from 'clsx';
import { PersonSummary } from '@/types';

interface PersonDrawerProps {
  person?: PersonSummary | null;
  open: boolean;
  onClose: () => void;
}

const statusColors: Record<string, string> = {
  zamanında: 'text-emerald-400',
  'geç': 'text-amber-400',
  'gelmedi': 'text-red-400',
};

const PersonDrawer = ({ person, open, onClose }: PersonDrawerProps) => {
  return (
    <div
      className={clsx(
        'fixed inset-0 z-50 transition',
        open ? 'pointer-events-auto' : 'pointer-events-none'
      )}
    >
      <div
        className={clsx(
          'absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />
      <div
        className={clsx(
          'absolute top-0 right-0 h-full w-full max-w-md bg-brand-card border-l border-white/10 shadow-2xl p-6 overflow-y-auto transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <button className="text-white/60 mb-6" onClick={onClose}>
          ← Geri
        </button>
        {person ? (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold">
                {person.ad} {person.soyad}
              </h3>
              <p className="text-white/60">{person.unvan ?? person.gorev ?? 'Görev tanımsız'}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 text-sm">
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-white/50 text-xs">TC Kimlik</p>
                <p className="font-medium">{person.tc}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-white/50 text-xs">Şube</p>
                <p className="font-medium">{person.sube}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-white/50 text-xs">Telefon</p>
                <p className="font-medium">{person.telefon ?? '—'}</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Son 30 Gün Yoklama Özeti</h4>
              <div className="space-y-2 text-sm">
                {person.son30GunYoklama.map((record) => (
                  <div
                    key={record.tarih}
                    className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2"
                  >
                    <span>{record.tarih}</span>
                    <span className={statusColors[record.durum] ?? 'text-white'}>
                      {record.durum}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-white/50">Personel seçilmedi.</p>
        )}
      </div>
    </div>
  );
};

export default PersonDrawer;
