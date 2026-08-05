import { useGetHistory, getGetHistoryQueryKey } from '@workspace/api-client-react';
import { USER_ID } from '@/hooks/use-crop-advisory';

/** Combined history (crop advisories + diagnoses) for the hardcoded prototype user. */
export function useCombinedHistory() {
  return useGetHistory(USER_ID, {
    query: { queryKey: getGetHistoryQueryKey(USER_ID) },
  });
}
