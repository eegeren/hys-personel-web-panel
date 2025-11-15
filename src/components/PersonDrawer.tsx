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
          'absolute top-0 right-0 h-full w-full max-w-md bg-white backdrop-blur-2xl border-l border-slate-100 shadow-2xl p-6 overflow-y-auto transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <button className="text-slate-500 mb-6 hover:text-slate-700 transition" onClick={onClose}>
          ← Geri
        </button>
        {person ? (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl glass-panel border border-slate-100 text-slate-900">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-accent to-pink-500 flex items-center justify-center text-xl font-semibold text-white mb-4">
                {person.ad?.[0]}
                {person.soyad?.[0]}
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                {person.ad} {person.soyad}
              </h3>
              <p className="text-slate-500">{person.unvan ?? person.gorev ?? 'Görev tanımsız'}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 text-sm text-slate-900">
              <div className="bg-white rounded-xl p-4 border border-slate-100">
                <p className="text-slate-400 text-xs">TC Kimlik</p>
                <p className="font-medium">{person.tc}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-100">
                <p className="text-slate-400 text-xs">Şube</p>
                <p className="font-medium">{person.sube}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-100">
                <p className="text-slate-400 text-xs">Telefon</p>
                <p className="font-medium">{person.telefon ?? '—'}</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-slate-900">Son 30 Gün Yoklama Özeti</h4>
              <div className="space-y-2 text-sm">
                {person.son30GunYoklama.map((record) => (
                  <div
                    key={record.tarih}
                    className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2 border border-slate-100"
                  >
                    <span className="text-slate-500">{record.tarih}</span>
                    <span className={statusColors[record.durum] ?? 'text-slate-600'}>
                      {record.durum}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-slate-500">Personel seçilmedi.</p>
        )}
      </div>
    </div>
  );
};

export default PersonDrawer;
