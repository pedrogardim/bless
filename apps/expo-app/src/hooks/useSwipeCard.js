import { useState, useEffect } from 'react';
import { useSelector, useDispatch, batch } from 'react-redux';
import { sendPushNotification } from 'utils/notificationsUtils';
import { useTranslation } from 'react-i18next';
import { getRelationBack, saveRelation } from 'store/cardsSlice';
import { saveMatch } from 'store/matchesSlice';
import { getCards } from 'store/cardsSlice';
import { undoRelation } from 'store/relationsSlice';
import { openNewMatchModal, setTutorialCompleted } from 'store/appStatusSlice';

const useSwipeCard = ({ setButtonsBlocked, swipePosition, swiperRef }) => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);
  const { matches } = useSelector(state => state.matches);
  const [undoTriggered, setUndoTriggered] = useState(false);
  const [swiperCardIndex, setSwiperCardIndex] = useState(0);
  const [isSavingRelation, setIsSavingRelation] = useState(false);
  const [isLastSwipe, setIsLastSwipe] = useState(false);
  const [isAdCard, setIsAdCard] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (!isSavingRelation && isLastSwipe) {
      dispatch(getCards(appUser));
      setIsLastSwipe(false);
    }
  }, [isSavingRelation, isLastSwipe, appUser, dispatch]);

  useEffect(() => {
    setSwiperCardIndex(0);
  }, [cards]);

  useEffect(() => {
    setIsAdCard(!!cards.items[swiperCardIndex]?.adCard);
  }, [cards, swiperCardIndex]);

  const isTutorialCard = !!cards.items[swiperCardIndex]?.tutorialCard;

  const openMatchModal = (matchId, cardNumber) =>
    dispatch(
      openNewMatchModal({
        userData: cards.items[cardNumber],
        matchId: matchId
      })
    );

  const undoSwipe = async () => {
    const matchToUndo = matches.find(
      match => match.userData._id === cards.items[swiperCardIndex - 1]._id
    )?._id;

    await dispatch(
      undoRelation(
        appUser._id,
        cards.items[swiperCardIndex - 1]._id,
        matchToUndo
      )
    );
    setSwiperCardIndex(prev => prev - 1);
    setButtonsBlocked(false);
    setUndoTriggered(false);
  };

  const onUndo = () => {
    if (swiperCardIndex === 0) {
      setButtonsBlocked(false);
      return;
    }
    setUndoTriggered(true);
    setButtonsBlocked(true);
    swiperRef.current.swipeBack();
  };

  const onSwiped = cardNumber => {
    swipePosition.current = [0, 0];
    if (cardNumber === cards.items.length - 1) {
      setIsLastSwipe(true);
      // dispatch(getCards(appUser));
    }
    if (undoTriggered) {
      undoSwipe();
      return;
    }
    if (isTutorialCard && cardNumber === 3) {
      dispatch(setTutorialCompleted());
    }
    setSwiperCardIndex(cardNumber + 1);
    setButtonsBlocked(false);
  };

  const onSwipedTop = async cardNumber => {
    const cardUser = cards.items[cardNumber];

    if (isAdCard || isTutorialCard) {
      return;
    }

    setIsSavingRelation(true);

    batch(async () => {
      await dispatch(saveRelation(appUser._id, cardUser._id, 'superlike'));
      await dispatch(saveRelation(cardUser._id, appUser._id, 'superlike'));
    });

    const matchId = await dispatch(saveMatch(appUser, cardUser));

    setIsSavingRelation(false);

    openMatchModal(matchId, cardNumber);
    return matchId;
  };

  const onSwipedRight = async cardNumber => {
    const cardUser = cards.items[cardNumber];
    if (isAdCard || isTutorialCard) {
      return;
    }

    setIsSavingRelation(true);

    await dispatch(saveRelation(appUser._id, cardUser._id, 'like'));

    sendPushNotification({
      receiverId: cardUser._id,
      title: appUser.name,
      text: t('notification.liked'),
      data: {
        type: 'likeReceived',
        conversationId: null,
        userData: appUser
      }
    });

    // verifica se cardUser._id deu like back
    const relationBack = await dispatch(
      getRelationBack(cardUser._id, appUser._id)
    );

    setIsSavingRelation(false);

    if (relationBack === 'like') {
      const matchId = await dispatch(saveMatch(appUser, cardUser));
      openMatchModal(matchId, cardNumber);

      return matchId;
    }
    return null;
  };

  const onSwipedLeft = async cardNumber => {
    const cardUser = cards.items[cardNumber];
    if (isAdCard || isTutorialCard) {
      return;
    }
    setIsSavingRelation(true);
    await dispatch(saveRelation(appUser._id, cardUser._id, 'dislike'));
    setIsSavingRelation(false);
    return false;
  };

  return {
    onSwipedTop,
    onSwipedLeft,
    onSwipedRight,
    onSwiped,
    onUndo,
    swiperCardIndex,
    isAdCard,
    isTutorialCard
  };
};

export default useSwipeCard;
