import { useEffect, useState } from 'react';
import { getCompetitionDetailById } from '@/services';
import type { CompetitionDetailView } from '@/types';

export function useCompetitionDetail(id: string) {
  const [data, setData] = useState<CompetitionDetailView | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    getCompetitionDetailById(id)
      .then((detail) => {
        if (active) {
          setData(detail);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err : new Error('Failed to load competition detail'));
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { data, isLoading, error };
}
