import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const messagesSlice = createSlice({
  name: 'messages',
  initialState: { messages: [], messageCount: 0 },
  reducers: {
    storeMessages(state, action) {
      state.messages = action.payload.messages;
      state.messageCount = action.payload.messageCount;
    },
    pushMessages(state, action) {
      // console.log('action.payload', ...action.payload);
      state.messages = [...state.messages, ...action.payload.messages];
      state.messageCount = action.payload.messageCount;
    },
    addMessage(state, action) {
      state.messages = [action.payload, ...state.messages];
    },
  },
});

export const loadMessages =
  (conversationId, skip = 0, limit = 50) =>
  async dispatch => {
    try {
      const response = await axios.get(
        `${config.apiUrl}/messages/${conversationId}?skip=${skip}&limit=${limit}`,
      );
      console.log(response.data);
      dispatch(storeMessages(response.data));
    } catch (err) {
      throw new Error(err);
    }
  };

export const loadMoreMessages =
  (conversationId, skip = 0, limit = 50) =>
  async dispatch => {
    try {
      const response = await axios.get(
        `${config.apiUrl}/messages/${conversationId}?skip=${skip}&limit=${limit}`,
      );
      dispatch(pushMessages(response.data));
    } catch (err) {
      throw new Error(err);
    }
  };

export const { storeMessages, addMessage, pushMessages } =
  messagesSlice.actions;
export default messagesSlice.reducer;
