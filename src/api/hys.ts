import axios from 'axios';
import dayjs from 'dayjs';
import { BASE_API_URL } from '@/config';
import { CheckinReportRow, Person, ShiftRange } from '@/types';

const client = axios.create({
  baseURL: BASE_API_URL,
  timeout: 15000,
});

const mapApiError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const path = error.config?.url ?? 'bilinmeyen uç nokta';
    const message = error.response?.data?.message ?? error.message;
    return new Error(`Sunucuya ulaşılamıyor ${path}: ${message}`);
  }
  return new Error('Beklenmeyen istemci hatası');
};

export const fetchPersonnel = async (): Promise<Person[]> => {
  try {
    // Personel listesini tek seferde alıp istemci tarafında filtrelemek daha hızlı.
    const { data } = await client.get<Person[]>('/personel_detay', {
      params: { all: 1, limit: 2000 },
    });
    return data;
  } catch (error) {
    throw mapApiError(error);
  }
};

interface CheckinParams {
  date: string;
  store?: string;
}

export const fetchDailyCheckins = async ({ date, store }: CheckinParams): Promise<CheckinReportRow[]> => {
  try {
    const params: Record<string, string> = { date: dayjs(date).format('YYYY-MM-DD') };
    if (store && store !== 'all') {
      // Backend tarafında henüz kesin parametre adı paylaşılmadığından sube_adi kullanıyoruz.
      params.sube_adi = store;
    }
    const { data } = await client.get<CheckinReportRow[]>('/checkin/report', { params });
    return data;
  } catch (error) {
    throw mapApiError(error);
  }
};

export const fetchShiftToday = async (subeKodu: string): Promise<ShiftRange[]> => {
  if (!subeKodu) return [];
  try {
    const { data } = await client.get<ShiftRange[]>('/shift-today', {
      params: { sube_kodu: subeKodu },
    });
    return data;
  } catch (error) {
    throw mapApiError(error);
  }
};

export const fetchHealth = async (): Promise<{ status: string }> => {
  try {
    const { data } = await client.get('/healthz');
    return data;
  } catch (error) {
    throw mapApiError(error);
  }
};
