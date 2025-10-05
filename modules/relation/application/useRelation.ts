import { useRouter } from "expo-router";
import { useSelector } from "react-redux";
import useEnergy from "hooks/useEnergy";
import { useSubscription } from "modules/subscription/application/useSubscription";
import { useRelations } from "../../../src/hooks/useRelations";
import { RootState } from "types/store";

const useRelation = () => {
  const router = useRouter();
  const { updateEnergy } = useEnergy();
  const { appUser } = useSelector((state: RootState) => state.appUser);
  const { isUserGold, showSubscriptionModal } = useSubscription();
  const { createSwipe, undoLastSwipe, isLoading } = useRelations();

  const onUndo = async (id: string) => {
    if (!isUserGold()) return { blocked: true };
    try {
      const success = await undoLastSwipe();
      return { blocked: !success };
    } catch (error) {
      console.error("Error undoing swipe:", error);
      return { blocked: true };
    }
  };

  const onInstantLike = async (id: string) => {
    if (!isUserGold()) return { blocked: true };
    try {
      const result = await createSwipe(id, "super_like");
      if (result.isMatch && result.match) {
        router.replace({
          pathname: "/modal/match",
          params: { userProfileId: id, matchId: result.match.id },
        });
      }
      return { blocked: false };
    } catch (error) {
      console.error("Error creating super like:", error);
      return { blocked: true };
    }
  };

  const onLike = async (id: string) => {
    const energyLeft = await updateEnergy("like");
    if (energyLeft < 0) return { blocked: true };

    try {
      const result = await createSwipe(id, "like");
      if (result.isMatch && result.match) {
        router.replace({
          pathname: "/modal/match",
          params: { userProfileId: id, matchId: result.match.id },
        });
      }
      return { blocked: false, likeBack: result.isMatch };
    } catch (error) {
      console.error("Error creating like:", error);
      return { blocked: true };
    }
  };

  const onDislike = async (id: string) => {
    const energyLeft = await updateEnergy("dislike");
    if (energyLeft < 0) return { blocked: true };

    try {
      await createSwipe(id, "dislike");
      return { blocked: false };
    } catch (error) {
      console.error("Error creating dislike:", error);
      return { blocked: true };
    }
  };

  const onMatchRemove = async (matchId: string, targetUser: string) => {
    // TODO: Implementar eliminación de match en Supabase
    console.log("Remove match:", matchId, targetUser);
    return true;
  };

  return {
    onLike,
    onDislike,
    onInstantLike,
    onUndo,
    onMatchRemove,
    isLoading,
  };
};

export default useRelation;
