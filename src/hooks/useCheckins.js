import { useCallback, useEffect, useState } from 'react';
import { fetchDailyCheckins } from '@/api/hys';
export const useCheckins = (date, store) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // Tarih/mağaza kombinasyonuna göre raporu çekiyoruz.
            const response = await fetchDailyCheckins({ date, store });
            setData(response);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Bilinmeyen hata');
        }
        finally {
            setLoading(false);
        }
    }, [date, store]);
    useEffect(() => {
        load();
    }, [load]);
    return { data, loading, error, refetch: load };
};
