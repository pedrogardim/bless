import { trpc } from 'modules/common/trpc';
import { getQueryKey } from '@trpc/react-query';
import { useQueryClient } from '@tanstack/react-query';
import { Recommendation } from '@bless/types/recommendation/type';

const recommendationsQueryKey = getQueryKey(trpc.recommendations.getForUser);

export const useRecommendations = () => {
  const queryClient = useQueryClient();

  const removeRecommendation = (id: string) => {
    queryClient.setQueriesData(
      { queryKey: recommendationsQueryKey },
      (oldData: Recommendation[] | undefined) => {
        return (
          oldData && oldData.filter((item: Recommendation) => item._id !== id)
        );
      }
    );
  };

  return { removeRecommendation };
};
