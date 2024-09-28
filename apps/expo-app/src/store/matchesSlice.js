import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from 'utils/http';

export const matchesSlice = createSlice({
  name: 'matches',
  initialState: { matches: [], isLoading: true },
  reducers: {
    storeMatches(state, action) {
      state.matches = action.payload;
      state.isLoading = false;
    },
    removeMatch(state, action) {
      state.matches = state.matches.filter(
        match => match._id !== action.payload
      );
    },
    startLoading(state) {
      state.isLoading = true;
    },
    stopLoading(state) {
      state.isLoading = false;
    },
    updateLastMessage(state, action) {
      const { matchId, message } = action.payload;
      const matchToUpdateIndex = state.matches.findIndex(
        match => match._id === matchId
      );
      state.matches[matchToUpdateIndex].lastMessage = message;
    }
  }
});


//TODO: pasar a useQuery
export const deleteMatch = match => async dispatch => {
  try {
    const response = await authRequest(`matches/${match._id}`, null, 'DELETE');
    await dispatch(removeMatch(match._id));
    return response.data._id;
  } catch (err) {
    throw new Error(err);
  }
};

export const {
  storeMatches,
  startLoading,
  stopLoading,
  removeMatch,
  updateLastMessage
} = matchesSlice.actions;
export default matchesSlice.reducer;
