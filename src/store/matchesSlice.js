import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';
import { sendPushNotification } from '../utils/notificationsUtils';

export const matchesSlice = createSlice({
  name: 'matches',
  initialState: { matches: [], isLoading: false },
  reducers: {
    storeMatches(state, action) {
      state.matches = action.payload;
      state.isLoading = false;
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
    const response = await axios.get(
      `${config.apiUrl}/matches/getByUserId/${_id}`,
    );
    await dispatch(storeMatches(response.data));
  } catch (err) {
    dispatch(stopLoading());
    throw new Error(err);
  }
};

export const saveMatch = (user, item) => async dispatch => {
  try {
    const response = await axios.post(`${config.apiUrl}/matches`, {
      userId: user._id,
      itemId: item._id,
    });
    await dispatch(loadMatches(user._id));
    await sendPushNotification({
      receiverId: item._id,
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

export const { storeMatches, startLoading, stopLoading } = matchesSlice.actions;
export default matchesSlice.reducer;
