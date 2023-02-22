import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from '../utils/http';
import {
  setAppStatusVar,
  updateSwipeStatus,
  decrementSwipeCount,
} from './appStatusSlice';

const insertAdCards = cardArray => {
  const DUMMY_ADS = [
    'https://firebasestorage.googleapis.com/v0/b/blessapp-dce79.appspot.com/o/313117927_5783923864986710_7662200717237199215_n.jpg?alt=media&token=43f96ba4-629b-4969-8028-ab3a79976f79',
    'https://firebasestorage.googleapis.com/v0/b/blessapp-dce79.appspot.com/o/83629708_568364233758129_6062835396366817271_n.jpg?alt=media&token=b41fafd2-d4b3-44f6-a125-c74c827424a3',
    'https://firebasestorage.googleapis.com/v0/b/blessapp-dce79.appspot.com/o/294319334_5491111174267982_2864776046254923667_n.jpg?alt=media&token=32ac4a24-c680-42af-85c7-b0475c411f61',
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
