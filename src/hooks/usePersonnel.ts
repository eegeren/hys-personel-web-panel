import { useCallback, useEffect, useState } from 'react';
import { fetchPersonnel } from '@/api/hys';
import { Person } from '@/types';

let cache: Person[] | null = null;

export const usePersonnel = () => {
  const [data, setData] = useState<Person[]>(cache ?? []);
  const [loading, setLoading] = useState<boolean>(!cache);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchPersonnel();
      cache = response;
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bilinmeyen hata');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!cache) {
      // İlk açılışta personel listesini belleğe alıyoruz.
      load();
    }
  }, [load]);

  return { data, loading, error, refetch: load };
};
