import { useEffect, useState } from 'react';
import { getOrganizationVerification } from '@/services';
import type { OrganizationVerificationView } from '@/types';

export function useOrganizationVerification() {
  const [data, setData] = useState<OrganizationVerificationView | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    getOrganizationVerification()
      .then((res) => {
        if (active) {
          setData(res);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err : new Error('Failed to load verification status'));
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, isLoading, error };
}
