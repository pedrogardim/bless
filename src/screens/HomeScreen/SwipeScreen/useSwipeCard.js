import { useState, useEffect, useCallback } from 'react';
import { saveRelation } from '@store/cardsSlice';
import { useSelector, useDispatch } from 'react-redux';

const useSwipeCard = () => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const onSwipedTop = data => {
    console.log('Swipe Top', data);
  };
  const onSwipedLeft = data => {
    console.log(data);
  };
  const onSwipedRight = () => {};

  return { onSwipedTop, onSwipedLeft, onSwipedRight };
};

export default useSwipeCard;
