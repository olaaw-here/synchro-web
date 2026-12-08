import { useEffect, useState } from 'react';
import { getOrganizationProfile } from '@/services';
import type { OrganizationProfileView } from '@/types';

export function useOrganizationProfile() {
  const [data, setData] = useState<OrganizationProfileView | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    getOrganizationProfile()
      .then((profile) => {
        if (active) {
          setData(profile);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err : new Error('Failed to load organization profile'));
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, isLoading, error };
}
