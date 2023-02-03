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

export const getCards = user => async dispatch => {
  dispatch(setCards({ loading: true }));
  console.log('getting cards for ', user);
  try {
    const response = await axios.post(`${config.apiUrl}/users/getCards`, {
      user,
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
  console.log(userId, itemId, type);
  try {
    await axios.post(`${config.apiUrl}/relations/save`, {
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
