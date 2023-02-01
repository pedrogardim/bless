import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const matchesSlice = createSlice({
  name: 'matches',
  initialState: { matches: [] },
  reducers: {
    loadMatches(state, action) {
      state.matches = action.payload;
    },
  },
});

export const onLoadMatches = _id => async dispatch => {
  try {
    const response = await axios.get(
      `${config.apiUrl}/matches/getByUserId/${_id}`,
    );
    dispatch(loadMatches(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const { loadMatches } = matchesSlice.actions;
export default matchesSlice.reducer;
