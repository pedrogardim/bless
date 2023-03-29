import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from '@utils/http';
import { tutorialMockUser } from '@utils/swipeUtils';

import {
  setAppStatusVar,
  updateSwipesLeft,
  decrementSwipeCount,
} from './appStatusSlice';
import { loadMatches } from './matchesSlice';

export const cardsSlice = createSlice({
  name: 'cards',
  initialState: {
    cards: { items: [], loading: false },
  },
  reducers: {
    setCards: (state, action) => {
      state.cards = { ...state.cards, ...action.payload };
    },
    loadTutorialCards(state) {
      state.cards.items = [...Array(4)].map((_, i) => ({
        tutorialCard: true,
        index: i,
        ...(i === 2 && tutorialMockUser),
      }));
    },
  },
});

export const getCards = userData => async dispatch => {
  dispatch(setCards({ loading: true }));
  try {
    const response = await authRequest('users/getCards', { userData }, 'POST');
    const { data } = response;
    dispatch(updateSwipesLeft(data.swipesLeft));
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
    const res = await authRequest(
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

export const undoRelation = (userId, itemId, matchId) => async dispatch => {
  try {
    const response = await authRequest(
      'relations/undoRelation',
      { userId, itemId, matchId },
      'PUT',
    );
    if (matchId) {
      dispatch(loadMatches(userId));
    }
    return response;
  } catch (err) {
    throw new Error(err);
  }
};

export const { setCards, loadTutorialCards } = cardsSlice.actions;
export default cardsSlice.reducer;
