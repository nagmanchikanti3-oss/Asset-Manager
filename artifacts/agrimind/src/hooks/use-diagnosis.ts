import {
  useAdviseDiagnose,
  useGetDiagnosisHistory,
  getGetDiagnosisHistoryQueryKey,
  getGetHistoryQueryKey,
  getGetDashboardQueryKey,
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { USER_ID } from '@/hooks/use-crop-advisory';

/** Mutation to request an AI disease diagnosis for reported symptoms. */
export function useDiseaseDiagnosis() {
  const queryClient = useQueryClient();
  return useAdviseDiagnose({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetDiagnosisHistoryQueryKey(USER_ID),
        });
        queryClient.invalidateQueries({
          queryKey: getGetHistoryQueryKey(USER_ID),
        });
        queryClient.invalidateQueries({
          queryKey: getGetDashboardQueryKey(USER_ID),
        });
      },
    },
  });
}

/** Query for the full disease diagnosis history of the hardcoded prototype user. */
export function useDiagnosisHistory() {
  return useGetDiagnosisHistory(USER_ID, {
    query: { queryKey: getGetDiagnosisHistoryQueryKey(USER_ID) },
  });
}
