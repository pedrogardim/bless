import { useState, useRef, type MutableRefObject } from 'react';
import { getButtonsFill } from 'utils/swipeUtils';
import { useRouter } from 'expo-router';
import Swiper, { type SwiperProps } from 'react-native-deck-swiper';
import type { Recommendation } from '@bless/types/recommendation/type';
import { UseTRPCQueryResult } from '@trpc/react-query/dist/shared';
import useRelation from './useRelation';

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

  const {
    onLike,
    onDislike,
    onInstantLike,
    onUndo: onUndoMutation,
    isLoading: isLoadingRelation
  } = useRelation();

  const swipePosition = useRef([0, 0]);
  const swiperRef = useRef<Swiper<Recommendation> | null>(null);

  const [undoTriggered, setUndoTriggered] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  // const [isAdCard, setIsAdCard] = useState(false);

  const isBlocked = isLoading || isLoadingRelation;

  const afterRelationSave = async (index: number) => {
    if (index === recommendations.length - 1) {
      refetchRecommendations();
      setCardIndex(0);
      swiperRef.current?.jumpToCardIndex(0);
    }
  };

  // useEffect(() => {
  //   if (!isSavingRelation && isLastSwipe) {
  //     dispatch(getCards(appUser));
  //     setIsLastSwipe(false);
  //   }
  // }, [isSavingRelation, isLastSwipe, appUser, dispatch]);

  // useEffect(() => {
  //   setIsAdCard(!!recommendations[cardIndex]?.adCard);
  // }, [recommendations, cardIndex]);

  // const isTutorialCard = !!recommendations[cardIndex]?.tutorialCard;

  const undoSwipe = async () => {
    const cardUser = recommendations[cardIndex - 1];
    const { blocked } = await onUndoMutation(cardUser._id);
    setUndoTriggered(false);
    if (blocked) return swiperRef?.current?.jumpToCardIndex(cardIndex);
    setCardIndex(prev => prev - 1);
  };

  const onUndo = () => {
    if (cardIndex === 0 || !swiperRef.current) return;
    setUndoTriggered(true);
    swiperRef.current.swipeBack();
  };

  const onSwiped = (index: number) => {
    swipePosition.current = [0, 0];
    if (!recommendations) return;

    if (undoTriggered) return undoSwipe();
    // if (isTutorialCard && cardNumber === 3) setTutorialCompleted());
    setCardIndex(index + 1);
  };

  const onSwipedTop = async (index: number) => {
    if (!recommendations) return;
    const cardUser = recommendations[index];
    // if (isAdCard || isTutorialCard) return;

    const { blocked } = await onInstantLike(cardUser._id);
    if (blocked) {
      swiperRef.current?.swipeBack();
      setCardIndex(index);
    }
    afterRelationSave(index);
  };

  const onSwipedRight = async (index: number) => {
    if (!recommendations) return;
    const cardUser = recommendations[index];

    // if (isAdCard || isTutorialCard) return;

    const { blocked } = await onLike(cardUser._id);
    if (blocked) {
      swiperRef.current?.swipeBack();
      setCardIndex(index);
    }
    afterRelationSave(index);
  };

  const onSwipedLeft = async (index: number) => {
    if (!recommendations) return;
    const cardUser = recommendations[index];
    // if (isAdCard || isTutorialCard) return;

    const { blocked } = await onDislike(cardUser._id);
    if (blocked) {
      swiperRef.current?.swipeBack();
      setCardIndex(index);
    }
    afterRelationSave(index);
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
