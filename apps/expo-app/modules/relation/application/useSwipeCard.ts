import { useState, useEffect, useRef, type MutableRefObject } from 'react';
import { getButtonsFill } from 'utils/swipeUtils';
import { trpc } from 'modules/common/trpc';
import { useRouter } from 'expo-router';
import Swiper, { type SwiperProps } from 'react-native-deck-swiper';
import type { Recommendation } from '@bless/types/recommendation/type';
import { UseTRPCQueryResult } from '@trpc/react-query/dist/shared';

export interface UseSwipeCardReturnType
  extends Partial<SwiperProps<Recommendation>> {
  recommendations: Recommendation[];
  isLoading: boolean;
  isBlocked: boolean;
  onUndo: () => void;
  cardIndex: number;
  swipePosition: MutableRefObject<number[]>;
  swiperRef: MutableRefObject<Swiper<Recommendation> | null>;
}

const useSwipeCard = (
  recommendationsQuery: UseTRPCQueryResult<Recommendation[], unknown>
): UseSwipeCardReturnType => {
  const router = useRouter();

  const {
    data: recommendations = [],
    isFetching: isLoading,
    refetch: refetchRecommendations
  } = recommendationsQuery;

  const { mutateAsync: saveRelation, isPending: isLoadingRelation } =
    trpc.relation.save.useMutation();

  const { mutateAsync: undoRelation, isPending: isLoadingUndo } =
    trpc.relation.undo.useMutation();

  const swipePosition = useRef([0, 0]);
  const swiperRef = useRef<Swiper<Recommendation> | null>(null);

  const [undoTriggered, setUndoTriggered] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  // const [isAdCard, setIsAdCard] = useState(false);

  const isBlocked = isLoading || isLoadingRelation || isLoadingUndo;

  const onSaveRelation = async (
    index: number,
    input: Parameters<typeof saveRelation>[0]
  ) => {
    const relation = await saveRelation(input);
    if (index === recommendations.length - 1) refetchRecommendations();
    return relation;
  };

  // useEffect(() => {
  //   if (!isSavingRelation && isLastSwipe) {
  //     dispatch(getCards(appUser));
  //     setIsLastSwipe(false);
  //   }
  // }, [isSavingRelation, isLastSwipe, appUser, dispatch]);

  useEffect(() => {
    if (recommendations.length > 0 && cardIndex !== 0) setCardIndex(0);
  }, [recommendations]);
  // useEffect(() => {
  //   setIsAdCard(!!recommendations[cardIndex]?.adCard);
  // }, [recommendations, cardIndex]);

  // const isTutorialCard = !!recommendations[cardIndex]?.tutorialCard;

  const undoSwipe = async () => {
    await undoRelation(recommendations[cardIndex - 1]._id);
    setCardIndex(prev => prev - 1);
    setUndoTriggered(false);
  };

  const onUndo = () => {
    if (cardIndex === 0 || !swiperRef.current) return;
    setUndoTriggered(true);
    swiperRef.current.swipeBack();
  };

  const onSwiped = (index: number) => {
    swipePosition.current = [0, 0];
    if (!recommendations) return;

    if (undoTriggered) {
      undoSwipe();
      return;
    }
    // if (isTutorialCard && cardNumber === 3) setTutorialCompleted());
    setCardIndex(index + 1);
  };

  const onSwipedTop = async (index: number) => {
    if (!recommendations) return;
    const cardUser = recommendations[index];
    // if (isAdCard || isTutorialCard) return;

    const { matchId } = await onSaveRelation(index, {
      itemId: cardUser._id,
      type: 'superlike'
    });

    router.replace({
      pathname: '/modal/match',
      params: { userProfileId: cardUser._id, matchId }
    });
  };

  const onSwipedRight = async (index: number) => {
    if (!recommendations) return;
    const cardUser = recommendations[index];

    // if (isAdCard || isTutorialCard) return;

    const { likeBack, matchId } = await onSaveRelation(index, {
      itemId: cardUser._id,
      type: 'like'
    });

    if (likeBack)
      router.replace({
        pathname: '/modal/match',
        params: { userProfileId: cardUser._id, matchId }
      });
  };

  const onSwipedLeft = async (index: number) => {
    if (!recommendations) return;
    const cardUser = recommendations[index];
    // if (isAdCard || isTutorialCard) return;

    await onSaveRelation(index, { itemId: cardUser._id, type: 'dislike' });
  };

  const onTapCard = (cardNumber: number) => {
    router.push({
      pathname: '/modal/userprofile',
      params: {
        userProfileId: recommendations[cardNumber]._id,
        screen: 'discover'
      }
    });
  };

  const onSwiping = (x: number) => {
    swipePosition.current = getButtonsFill(x);
  };

  const onSwipedAborted = () => {
    swipePosition.current = [0, 0];
  };

  return {
    recommendations,
    isLoading,
    onUndo,
    cardIndex,
    swipePosition,
    swiperRef,
    isBlocked,
    onSwipedTop,
    onSwipedLeft,
    onSwipedRight,
    onSwiped,
    onSwiping,
    onTapCard,
    onSwipedAborted
    // isAdCard,
    // isTutorialCard
  };
};

export default useSwipeCard;
