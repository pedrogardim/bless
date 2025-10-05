import { useRecommendations as useSupabaseRecommendations } from "../../../src/hooks/useRecommendations";

export const useRecommendations = () => {
  const { recommendations, isLoading, error, refetch, removeRecommendation } =
    useSupabaseRecommendations();

  return {
    recommendations,
    isLoading,
    error,
    refetch,
    removeRecommendation,
  };
};
