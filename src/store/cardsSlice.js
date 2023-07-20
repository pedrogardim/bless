import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from 'utils/http';
import { tutorialMockUser } from 'utils/swipeUtils';

import {
  setAppStatusVar,
  updateSwipesLeft,
  decrementSwipeCount
} from './appStatusSlice';
import { loadMatches } from './matchesSlice';

export const cardsSlice = createSlice({
  name: 'cards',
  initialState: {
    cards: { items: [] },
    isBlockedByAd: false,
    adTimerProgress: 0,
    isLoading: false
  },
  reducers: {
    setCards: (state, action) => {
      state.cards = { ...state.cards, ...action.payload };
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    loadTutorialCards(state) {
      state.cards.items = [...Array(4)].map((_, i) => ({
        tutorialCard: true,
        index: i,
        ...(i === 2 && tutorialMockUser)
      }));
    },
    removeCard(state, action) {
      state.cards.items = state.cards.items.filter(
        card => card._id !== action.payload
      );
    },
    setIsBlocked(state, action) {
      state.isBlockedByAd = action.payload;
    },
    setProgress(state, action) {
      state.adTimerProgress = action.payload;
    }
  }
});

export const getCards = (userData, sortMode) => async dispatch => {
  dispatch(setIsLoading(true));
  try {
    const response = await authRequest(
      'users/getCards',
      { userData, sortMode },
      'POST'
    );
    const { data } = response;

    // dispatch(updateSwipesLeft(data.swipesLeft));
    dispatch(
      setCards({
        items: data.data || []
      })
    );
    dispatch(setIsLoading(false));
  } catch (err) {
    if (err.toString().indexOf('401') >= 0) {
      await dispatch(
        setAppStatusVar({
          key: 'tokenExpired',
          value: true
        })
      );
    }

    dispatch(setIsLoading(false));
    //    throw new Error(err);
  }
};

export const getRelationBack = (userId, targetUserId) => async dispatch => {
  try {
    const response = await authRequest(
      `relations/getRelationBack/${userId}/${targetUserId}`
    );
    return response.data;
  } catch (err) {
    throw new Error(err);
  }
};

export const saveRelation = (userId, itemId, type) => async dispatch => {
  try {
    dispatch(decrementSwipeCount());
    const res = await authRequest(
      'relations',
      {
        userId,
        itemId,
        type
      },
      'POST'
    );
  } catch (err) {
    throw new Error(err);
  }
};

export const undoRelation = (userId, itemId, matchId) => async dispatch => {
  try {
    const response = await authRequest(
      'relations/undoRelation',
      { userId, itemId, matchId },
      'PUT'
    );
    if (matchId) {
      dispatch(loadMatches(userId));
    }
    return response;
  } catch (err) {
    throw new Error(err);
  }
};

export const triggerAdCardBlock = () => async dispatch => {
  const blockingDuration = 8;
  const timerFps = 1;

  dispatch(setIsBlocked(true));
  let progress = 0;
  const timer = setInterval(() => {
    progress += 100 / (blockingDuration / timerFps);
    dispatch(setProgress(progress));
    if (progress >= 100) {
      dispatch(setIsBlocked(false));
      clearInterval(timer);
    }
  }, 1000 / timerFps);
};

export const {
  setCards,
  loadTutorialCards,
  removeCard,
  setIsBlocked,
  setIsLoading,
  setProgress
} = cardsSlice.actions;
export default cardsSlice.reducer;
