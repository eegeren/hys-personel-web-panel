import { useCallback, useEffect, useState } from 'react';
import { fetchDailyCheckins } from '@/api/hys';
import { CheckinReportRow } from '@/types';

export const useCheckins = (date: string, store: string) => {
  const [data, setData] = useState<CheckinReportRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Tarih/mağaza kombinasyonuna göre raporu çekiyoruz.
      const response = await fetchDailyCheckins({ date, store });
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bilinmeyen hata');
    } finally {
      setLoading(false);
    }
  }, [date, store]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
};
