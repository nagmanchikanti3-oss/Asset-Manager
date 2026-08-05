import { useGetDashboard, getGetDashboardQueryKey } from '@workspace/api-client-react';
import { USER_ID } from '@/hooks/use-crop-advisory';

/** Dashboard summary stats for the hardcoded prototype user. */
export function useDashboardStats() {
  return useGetDashboard(USER_ID, {
    query: { queryKey: getGetDashboardQueryKey(USER_ID) },
  });
}
