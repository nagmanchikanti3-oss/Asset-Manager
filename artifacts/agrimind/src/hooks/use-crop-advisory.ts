import {
  useAdviseCrop,
  useGetCropHistory,
  getGetCropHistoryQueryKey,
  getGetHistoryQueryKey,
  getGetDashboardQueryKey,
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';

const USER_ID = 1;

/** Mutation to request an AI crop recommendation for the given soil/climate inputs. */
export function useCropAdvisory() {
  const queryClient = useQueryClient();
  return useAdviseCrop({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetCropHistoryQueryKey(USER_ID),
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

/** Query for the full crop advisory history of the hardcoded prototype user. */
export function useCropAdvisoryHistory() {
  return useGetCropHistory(USER_ID, {
    query: { queryKey: getGetCropHistoryQueryKey(USER_ID) },
  });
}

export { USER_ID };
