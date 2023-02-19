import { createSlice } from '@reduxjs/toolkit';
import { sendPushNotification } from '../utils/notificationsUtils';
import { authRequest } from '../utils/http';

export const matchesSlice = createSlice({
  name: 'matches',
  initialState: { matches: [], isLoading: false },
  reducers: {
    storeMatches(state, action) {
      state.matches = action.payload;
      state.isLoading = false;
    },
    removeMatch(state, action) {
      state.matches = state.matches.filter(
        match => match._id !== action.payload,
      );
    },
    startLoading(state) {
      state.isLoading = true;
    },
    stopLoading(state) {
      state.isLoading = false;
    },
  },
});

export const loadMatches = _id => async dispatch => {
  try {
    dispatch(startLoading());
    const response = await authRequest(`matches/getByUserId/${_id}`);
    await dispatch(storeMatches(response.data));
  } catch (err) {
    dispatch(stopLoading());
    throw new Error(err);
  }
};

export const saveMatch = (user, item) => async (dispatch, getState) => {
  try {
    const response = await authRequest(
      'matches',
      {
        userId: user._id,
        itemId: item._id,
      },
      'POST',
    );
    await dispatch(loadMatches(user._id));
    await sendPushNotification({
      receiverId: item._id,
      //TODO: [BD-155] traduzir textos de PN
      title: 'Um novo Bless!',
      text: `${user.name} e você agora estão conectados!`,
      data: {
        type: 'match',
        conversationId: response.data._id,
        userData: user,
      },
    });
    return response.data._id;
  } catch (err) {
    throw new Error(err);
  }
};

export const deleteMatch = match => async dispatch => {
  try {
    const response = await authRequest(`matches/${match._id}`, null, 'DELETE');
    await dispatch(removeMatch(match._id));
    await sendPushNotification({
      receiverId: match.userData._id,
      //TODO: [BD-155] traduzir textos de PN
      title: 'Ops!',
      text: `${match.userData.name} removeu a conexão com você`,
      data: {
        type: 'matchDelete',
        conversationId: match._id,
      },
    });
    return response.data._id;
  } catch (err) {
    throw new Error(err);
  }
};

export const { storeMatches, startLoading, stopLoading, removeMatch } =
  matchesSlice.actions;
export default matchesSlice.reducer;
