import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const cardsSlice = createSlice({
  name: 'cards',
  initialState: {
    cards: { items: [], itemsCount: 0, loading: false },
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
    const response = await axios.post(`${config.apiUrl}/users/getCards`, {
      userData,
    });
    const { data } = response;
    dispatch(
      setCards({
        items: data.data || [],
        itemsCount: data.count || 0,
        loading: false,
      }),
    );
  } catch (err) {
    dispatch(setCards({ loading: false }));
    throw new Error(err);
  }
};

export const saveRelation = (userId, itemId, type) => async dispatch => {
  try {
    await axios.post(`${config.apiUrl}/relations`, {
      userId,
      itemId,
      type,
    });
  } catch (err) {
    throw new Error(err);
  }
};

export const { setCards } = cardsSlice.actions;
export default cardsSlice.reducer;
