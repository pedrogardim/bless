import { trpc } from 'modules/common/trpc';
import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import useEnergy from 'hooks/useEnergy';
import { useSubscription } from 'modules/subscription/application/useSubscription';
import { removeMatch } from 'utils/relationUtils';
import { useLazyGetUserMatchesQuery } from 'store/matchApi';
import {
  useLazyGetDislikesQuery,
  useLazyGetLikesQuery
} from 'store/relationApi';
import { RootState } from 'types/store';

const useRelation = () => {
  const router = useRouter();
  const { updateEnergy } = useEnergy();
  const { appUser } = useSelector((state: RootState) => state.appUser);
  const { isUserGold, showSubscriptionModal } = useSubscription();

  // TODO: Refactor to use trpc hooks
  const [refetchMatches] = useLazyGetUserMatchesQuery();
  const [refetchDislikes] = useLazyGetDislikesQuery();
  const [refetchLikes] = useLazyGetLikesQuery();

  const { mutateAsync: saveRelation, isPending: isLoadingRelation } =
    trpc.relation.save.useMutation();

  const { mutateAsync: undoRelation, isPending: isLoadingUndo } =
    trpc.relation.undo.useMutation();

  const onUndo = async (id: string) => {
    if (!isUserGold()) return { blocked: true };
    const { blocked } = await undoRelation(id);
    if (blocked) showSubscriptionModal();
    return { blocked };
  };

  const onInstantLike = async (id: string) => {
    if (!isUserGold()) return { blocked: true };
    const { matchId, blocked } = await saveRelation({
      itemId: id,
      type: 'superlike'
    });

    refetchMatches(appUser._id);

    router.replace({
      pathname: '/modal/match',
      params: { userProfileId: id, matchId }
    });
    return { blocked };
  };

  const onLike = async (id: string) => {
    const energyLeft = updateEnergy('like');
    if (energyLeft < 0) return { blocked: true };

    const { likeBack, matchId, blocked } = await saveRelation({
      itemId: id,
      type: 'like'
    });

    if (blocked) return { blocked: true };
    refetchLikes(appUser._id);

    if (likeBack)
      router.replace({
        pathname: '/modal/match',
        params: { userProfileId: id, matchId }
      });

    return { blocked, likeBack };
  };

  const onDislike = async (id: string) => {
    const energyLeft = updateEnergy('dislike');
    if (energyLeft < 0) return { blocked: true };

    const { blocked } = await saveRelation({ itemId: id, type: 'dislike' });

    if (blocked) return { blocked: true };
    refetchDislikes(appUser._id);

    return { blocked };
  };

  const onMatchRemove = async (
    matchId: string,
    userId: string,
    targetUser: string
  ) => {
    await removeMatch(matchId, userId, targetUser);
    refetchMatches(appUser._id);
    return true;
  };

  return {
    onLike,
    onDislike,
    onInstantLike,
    onUndo,
    onMatchRemove,
    isLoading: isLoadingRelation || isLoadingUndo
  };
};

export default useRelation;
