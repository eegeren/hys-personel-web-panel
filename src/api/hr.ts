import axios from 'axios';
import { BASE_API_URL } from '@/config';

export type HRDashboardListItem = {
  id?: string | number;
  ad?: string;
  soyad?: string;
  departman?: string;
  sube?: string;
  pozisyon?: string;
  saat?: string;
  aciklama?: string;
  [key: string]: unknown;
};

export interface HRDashboardData {
  tarih: string;
  toplam_personel: number;
  izinli_sayisi: number;
  izinli_listesi: HRDashboardListItem[];
  sirket_disinda_sayisi: number;
  sirket_disinda_listesi: HRDashboardListItem[];
  vardiyada_olanlar: HRDashboardListItem[];
  giris_bildirmeyen_sayisi: number;
  giris_bildirmeyen_listesi: HRDashboardListItem[];
  gec_gelen_sayisi: number;
  gec_gelen_listesi: HRDashboardListItem[];
}

interface HRDashboardResponse {
  ok: boolean;
  data: HRDashboardData;
  message?: string;
}

const client = axios.create({
  baseURL: BASE_API_URL,
  timeout: 15000,
});

export const fetchHRDashboard = async (): Promise<HRDashboardData> => {
  const { data } = await client.get<HRDashboardResponse>('/hr/dashboard');

  if (!data.ok) {
    throw new Error(data.message ?? 'Personel dashboard verileri alinirken beklenmeyen hata.');
  }

  return data.data;
};
