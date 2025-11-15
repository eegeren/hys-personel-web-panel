import { useCallback, useEffect, useState } from 'react';
import { fetchPersonnel } from '@/api/hys';
let cache = null;
export const usePersonnel = () => {
    const [data, setData] = useState(cache ?? []);
    const [loading, setLoading] = useState(!cache);
    const [error, setError] = useState(null);
    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetchPersonnel();
            cache = response;
            setData(response);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Bilinmeyen hata');
        }
        finally {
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
