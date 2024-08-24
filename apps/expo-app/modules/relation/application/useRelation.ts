import { trpc } from 'modules/common/trpc';
import { useRouter } from 'expo-router';
import useEnergy from 'hooks/useEnergy';

const useRelation = () => {
  const router = useRouter();
  const { updateEnergy } = useEnergy();

  const { mutateAsync: saveRelation, isPending: isLoadingRelation } =
    trpc.relation.save.useMutation();

  const { mutateAsync: undoRelation, isPending: isLoadingUndo } =
    trpc.relation.undo.useMutation();

  const onUndo = async (id: string) => {
    await undoRelation(id);
  };

  const onInstantLike = async (id: string) => {
    const { matchId, blocked } = await saveRelation({
      itemId: id,
      type: 'superlike'
    });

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

    if (likeBack)
      router.replace({
        pathname: '/modal/match',
        params: { userProfileId: id, matchId }
      });

    return { blocked };
  };

  const onDislike = async (id: string) => {
    const energyLeft = updateEnergy('dislike');
    if (energyLeft < 0) return { blocked: true };

    const { blocked } = await saveRelation({ itemId: id, type: 'dislike' });
    return { blocked };
  };

  return {
    onLike,
    onDislike,
    onInstantLike,
    onUndo,
    isLoading: isLoadingRelation || isLoadingUndo
  };
};

export default useRelation;
