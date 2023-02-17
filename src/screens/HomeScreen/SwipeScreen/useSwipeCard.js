import { getRelationBack, saveRelation } from '@store/cardsSlice';
import { saveMatch } from '@store/matchesSlice';
import { getCards } from '@store/cardsSlice';

import { useSelector, useDispatch, batch } from 'react-redux';

const useSwipeCard = isAdCard => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { cards } = useSelector(state => state.cards);

  const onSwipedHandler = cardNumber => {
    if (cardNumber === cards.items.length - 1) {
      dispatch(getCards(appUser));
    }
  };

  const onSwipedTop = async cardNumber => {
    const cardUser = cards.items[cardNumber];
    onSwipedHandler(cardNumber);

    if (isAdCard) {
      return;
    }

    batch(() => {
      dispatch(saveRelation(appUser._id, cardUser._id, 'superlike'));
      dispatch(saveRelation(cardUser._id, appUser._id, 'superlike'));
    });

    const matchId = await dispatch(saveMatch(appUser, cardUser));
    return matchId;
  };

  const onSwipedRight = async cardNumber => {
    const cardUser = cards.items[cardNumber];
    onSwipedHandler(cardNumber);
    if (isAdCard) {
      return;
    }
    dispatch(saveRelation(appUser._id, cardUser._id, 'like'));

    // verifica se cardUser._id deu like back
    const relationBack = await dispatch(
      getRelationBack(cardUser._id, appUser._id),
    );
    if (relationBack === 'like') {
      const matchId = await dispatch(saveMatch(appUser, cardUser));
      return matchId;
    }
    return null;
  };

  const onSwipedLeft = async cardNumber => {
    const cardUser = cards.items[cardNumber];
    onSwipedHandler(cardNumber);
    if (!isAdCard) {
      dispatch(saveRelation(appUser._id, cardUser._id, 'dislike'));
    }

    return false;
  };

  return { onSwipedTop, onSwipedLeft, onSwipedRight };
};

export default useSwipeCard;
