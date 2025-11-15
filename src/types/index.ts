export interface Person {
  insan_id: string;
  tc: string;
  ad: string;
  soyad: string;
  gorev?: string;
  unvan?: string;
  sube: string;
  telefon?: string;
}

export type CheckinStatus = 'zamanında' | 'geç' | 'gelmedi';

export interface CheckinReportRow {
  magaza_kodu: string;
  sube_adi: string;
  insan_id: string;
  ad: string;
  soyad: string;
  vardiya_baslangic: string;
  giris_saati: string | null;
  gec_kalma_dk: number;
  durum: CheckinStatus;
}

export interface ShiftRange {
  sube_kodu: string;
  vardiya_baslama: string;
  vardiya_bitis: string;
  aciklama?: string;
}

export interface ApiState<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

export interface StoreAggregate {
  magaza_kodu: string;
  sube_adi: string;
  toplam_personel: number;
  giris_yapan: number;
  gec_gelen: number;
  gelmeyen: number;
  ilk_giris?: string;
  son_cikis?: string;
}

export interface PersonSummary extends Person {
  son30GunYoklama: Array<{
    tarih: string;
    durum: CheckinStatus;
  }>;
}
