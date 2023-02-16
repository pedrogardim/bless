import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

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
    const response = await axios.post(`${config.apiUrl}/users/getCards`, {
      userData,
    });
    const { data } = response;

    insertAdCards(data.data);

    dispatch(
      setCards({
        items: data.data || [],
        loading: false,
      }),
    );
  } catch (err) {
    dispatch(setCards({ loading: false }));
    throw new Error(err);
  }
};

export const getRelationBack = (userId, targetUserId) => async dispatch => {
  try {
    const response = await axios.get(
      `${config.apiUrl}/relations/getRelationBack/${userId}/${targetUserId}`,
    );
    return response.data;
  } catch (err) {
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
