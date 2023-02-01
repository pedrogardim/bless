import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const messagesSlice = createSlice({
  name: 'messages',
  initialState: { messages: [] },
  reducers: {
    loadMessagesSuccess(state, action) {
      state.messages = action.payload;
    },
    addMessage(state, action) {
      state.messages = [action.payload, ...state.messages];
    },
  },
});

export const onLoadMessages = conversationId => async dispatch => {
  try {
    const response = await axios.get(
      `${config.apiUrl}/messages/${conversationId}`,
    );
    dispatch(loadMessagesSuccess(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const onSendMessage = (conversationId, message) => {
  console.log('sendMessage', conversationId, message);

  return {
    type: 'SEND_MESSAGE',
    payload: { conversationId, message },
  };
};

export const { loadMessagesSuccess, addMessage } = messagesSlice.actions;
export default messagesSlice.reducer;
