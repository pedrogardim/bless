import React from 'react';
import { saveRelation } from '@store/cardsSlice';
import { useSelector, useDispatch } from 'react-redux';

const useSwipeCard = () => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const onSwipedTop = cardUser => {
    dispatch(saveRelation(appUser._id, cardUser._id, 'superlike'));
    return cardUser.likeBack;
  };

  const onSwipedRight = cardUser => {
    dispatch(saveRelation(appUser._id, cardUser._id, 'like'));
    return cardUser.likeBack;
  };

  const onSwipedLeft = cardUser => {
    dispatch(saveRelation(appUser._id, cardUser._id, 'dislike'));
    return false;
  };

  return { onSwipedTop, onSwipedLeft, onSwipedRight };
};

export default useSwipeCard;
