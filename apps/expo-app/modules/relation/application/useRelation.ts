import { trpc } from 'modules/common/trpc';
import { useRouter } from 'expo-router';
import useEnergy from 'hooks/useEnergy';
import { useSubscription } from 'modules/subscription/application/useSubscription';
import { useCurrentUser } from 'modules/user/useCurrentUser';

const useRelation = () => {
  const router = useRouter();
  const { updateEnergy } = useEnergy();
  const appUser = useCurrentUser();
  const { isUserGold, showSubscriptionModal } = useSubscription();
  const utils = trpc.useUtils();

  const { mutateAsync: saveRelation, isPending: isLoadingRelation } =
    trpc.relation.save.useMutation();

  const { mutateAsync: undoRelation, isPending: isLoadingUndo } =
    trpc.relation.undo.useMutation();

  const { mutateAsync: deleteMatch, isPending: isLoadingDeleteMatch } =
    trpc.match.delete.useMutation();

  const invalidateRelationQueries = async () => {
    await Promise.all([
      utils.relation.list.invalidate(),
      utils.relation.getReceivedLikes.invalidate(),
      utils.match.getByUserId.invalidate(appUser._id)
    ]);
  };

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
    await invalidateRelationQueries();

    router.replace({
      pathname: '/modal/match',
      params: { userProfileId: id, matchId: matchId?.toString() }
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
    await invalidateRelationQueries();

    if (likeBack)
      router.replace({
        pathname: '/modal/match',
        params: { userProfileId: id, matchId: matchId?.toString() }
      });

    return { blocked, likeBack };
  };

  const onDislike = async (id: string) => {
    const energyLeft = updateEnergy('dislike');
    if (energyLeft < 0) return { blocked: true };

    const { blocked } = await saveRelation({ itemId: id, type: 'dislike' });

    if (blocked) return { blocked: true };
    await invalidateRelationQueries();

    return { blocked };
  };

  const onMatchRemove = async (matchId: string, targetUser: string) => {
    await deleteMatch({
      matchId,
      sourceUserId: appUser._id,
      targetUserId: targetUser
    });
    await utils.match.getByUserId.invalidate(appUser._id);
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
