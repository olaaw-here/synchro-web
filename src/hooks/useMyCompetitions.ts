import { useEffect, useState } from 'react';
import { getMyCompetitions } from '@/services';
import type { MyCompetitionCardItem } from '@/types';

export function useMyCompetitions() {
  const [data, setData] = useState<MyCompetitionCardItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    getMyCompetitions()
      .then((items) => {
        if (active) {
          setData(items);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err : new Error('Failed to load competitions'));
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, isLoading, error };
}
