import React from 'react';
import { saveRelation } from '@store/cardsSlice';
import { saveMatch } from '@store/matchesSlice';

import { useSelector, useDispatch } from 'react-redux';

const useSwipeCard = () => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const onSwipedTop = async cardUser => {
    dispatch(saveRelation(appUser._id, cardUser._id, 'superlike'));
    if (cardUser.likeBack) {
      const matchId = await dispatch(saveMatch(appUser._id, cardUser._id));
      return matchId;
    }
    return cardUser.likeBack;
  };

  const onSwipedRight = async cardUser => {
    dispatch(saveRelation(appUser._id, cardUser._id, 'like'));
    if (cardUser.likeBack) {
      const matchId = await dispatch(saveMatch(appUser._id, cardUser._id));
      console.log('retornando matchId', matchId);
      return matchId;
    }
    return cardUser.likeBack;
  };

  const onSwipedLeft = cardUser => {
    dispatch(saveRelation(appUser._id, cardUser._id, 'dislike'));
    return false;
  };

  return { onSwipedTop, onSwipedLeft, onSwipedRight };
};

export default useSwipeCard;
