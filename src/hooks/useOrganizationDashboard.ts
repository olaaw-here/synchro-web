import { useEffect, useState } from 'react';
import { getOrganizationDashboardSummary } from '@/services';
import type { OrganizationDashboardSummary } from '@/types';

interface UseOrganizationDashboardResult {
  data: OrganizationDashboardSummary | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Thin hook for Organization Dashboard data.
 * Delegates data fetching to organizationDashboardService.
 */
export function useOrganizationDashboard(): UseOrganizationDashboardResult {
  const [data, setData] = useState<OrganizationDashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    getOrganizationDashboardSummary()
      .then((summary) => {
        if (isMounted) {
          setData(summary);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to load dashboard'));
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, isLoading, error };
}
