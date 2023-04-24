import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from '@utils/http';

export const messagesSlice = createSlice({
  name: 'messages',
  initialState: {
    messages: [],
    messageCount: 0,
    isLoading: true,
    currentlyPlaying: null,
  },
  reducers: {
    storeMessages(state, action) {
      state.messages = action.payload.messages;
      state.messageCount = action.payload.messageCount;
    },
    pushMessages(state, action) {
      state.messages = [...state.messages, ...action.payload.messages];
      state.messageCount = action.payload.messageCount;
    },
    addLocalMessage(state, action) {
      state.messages = [action.payload, ...state.messages];
    },
    clearChat(state) {
      state.messages = [];
      state.messageCount = 0;
    },
    setIsLoading(state, action) {
      state.isLoading = action.payload;
    },
    setCurrentlyPlaying(state, action) {
      state.currentlyPlaying = action.payload;
    },
  },
});

export const saveMessage = message => async dispatch => {
  try {
    await authRequest('messages/', { message }, 'POST');
  } catch (err) {
    throw new Error(err);
  }
};

export const loadMessages =
  (conversationId, skip = 0, limit = 50) =>
  async dispatch => {
    dispatch(setIsLoading(true));
    try {
      const response = await authRequest(
        `messages/${conversationId}?skip=${skip}&limit=${limit}`,
      );
      dispatch(storeMessages(response.data));
      dispatch(setIsLoading(false));
    } catch (err) {
      dispatch(setIsLoading(false));
      throw new Error(err);
    }
  };

export const loadMoreMessages =
  (conversationId, skip = 0, limit = 50) =>
  async dispatch => {
    try {
      const response = await authRequest(
        `messages/${conversationId}?skip=${skip}&limit=${limit}`,
      );
      dispatch(pushMessages(response.data));
    } catch (err) {
      throw new Error(err);
    }
  };

export const {
  storeMessages,
  addLocalMessage,
  pushMessages,
  clearChat,
  setIsLoading,
  setCurrentlyPlaying,
} = messagesSlice.actions;
export default messagesSlice.reducer;
