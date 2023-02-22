import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from '../utils/http';
import {
  setAppStatusVar,
  updateSwipeStatus,
  decrementSwipeCount,
} from './appStatusSlice';

const insertAdCards = cardArray => {
  const DUMMY_ADS = [
    'https://example.com/redacted-photo.jpg',
    'https://example.com/redacted-photo.jpg',
    'https://example.com/redacted-photo.jpg',
  ];

  cardArray.forEach(
    (_, index) =>
      index % 4 === 3 &&
      cardArray.splice(index, 0, {
        adCard: true,
        image: DUMMY_ADS[Math.floor(Math.random() * DUMMY_ADS.length)],
      }),
  );
};

export const cardsSlice = createSlice({
  name: 'cards',
  initialState: {
    cards: { items: [], loading: false },
  },
  reducers: {
    setCards: (state, action) => {
      state.cards = { ...state.cards, ...action.payload };
    },
  },
});

export const getCards = userData => async dispatch => {
  dispatch(setCards({ loading: true }));
  try {
    const response = await authRequest('users/getCards', { userData }, 'POST');
    const { data } = response;
    dispatch(updateSwipeStatus(data.swipeStatus));

    // insertAdCards(data.data);

    dispatch(
      setCards({
        items: data.data || [],
        loading: false,
      }),
    );
  } catch (err) {
    if (err.toString().indexOf('401') >= 0) {
      dispatch(
        setAppStatusVar({
          key: 'tokenExpired',
          value: true,
        }),
      );
    }

    dispatch(setCards({ loading: false }));
    //    throw new Error(err);
  }
};

export const getRelationBack = (userId, targetUserId) => async dispatch => {
  try {
    const response = await authRequest(
      `relations/getRelationBack/${userId}/${targetUserId}`,
    );
    return response.data;
  } catch (err) {
    throw new Error(err);
  }
};

export const saveRelation = (userId, itemId, type) => async dispatch => {
  try {
    await authRequest(
      'relations',
      {
        userId,
        itemId,
        type,
      },
      'POST',
    );
    dispatch(decrementSwipeCount());
  } catch (err) {
    throw new Error(err);
  }
};

export const { setCards } = cardsSlice.actions;
export default cardsSlice.reducer;
