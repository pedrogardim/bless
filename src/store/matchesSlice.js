import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const matchesSlice = createSlice({
  name: 'matches',
  initialState: { matches: [] },
  reducers: {
    storeMatches(state, action) {
      state.matches = action.payload;
    },
  },
});

export const loadMatches = _id => async dispatch => {
  try {
    const response = await axios.get(
      `${config.apiUrl}/matches/getByUserId/${_id}`,
    );
    await dispatch(storeMatches(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const saveMatch = (userId, itemId) => async dispatch => {
  try {
    const response = await axios.post(`${config.apiUrl}/matches`, {
      userId,
      itemId,
    });
    await dispatch(loadMatches(userId));
    return response.data._id;
  } catch (err) {
    throw new Error(err);
  }
};

export const { storeMatches } = matchesSlice.actions;
export default matchesSlice.reducer;
