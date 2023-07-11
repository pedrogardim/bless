import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from '@utils/http';

export const matchesSlice = createSlice({
  name: 'relations',
  initialState: {
    receivedLikes: [],
    swipeHistory: [],
    isLoading: true,
    isSaving: false,
    userDetails: null,
  },
  reducers: {
    setReceivedLikes(state, action) {
      state.receivedLikes = action.payload;
    },
    setSwipeHistory(state, action) {
      state.swipeHistory = action.payload;
    },
    setUserDetails(state, action) {
      state.userDetails = action.payload;
    },
    startLoading(state) {
      state.isLoading = true;
    },
    stopLoading(state) {
      state.isLoading = false;
    },
    startSaving(state) {
      state.isSaving = true;
    },
    stopSaving(state) {
      state.isSaving = false;
    },
    removeReceivedLikesItem(state, action) {
      state.receivedLikes = state.receivedLikes.filter(
        item => item._id !== action.payload,
      );
    },
    removeSwipeHistoryItem(state, action) {
      state.swipeHistory = state.swipeHistory.filter(
        item => item.userData._id !== action.payload,
      );
    },
    changeRelationType(state, action) {
      const { userId, newType } = action.payload;
      const targetIndex = state.swipeHistory.findIndex(
        item => item.userData._id === userId,
      );
      state.swipeHistory[targetIndex].type = newType;
    },
  },
});

export const loadReceivedLikes = (_id, matches) => async dispatch => {
  try {
    dispatch(startLoading());
    const response = await authRequest(`relations/getReceivedLikes/${_id}`);
    const matchedUsers = [...new Set(matches.map(match => match.userData._id))];
    const filteredArray = response.data.filter(
      swipe => !matchedUsers.includes(swipe._id),
    );
    dispatch(setReceivedLikes(filteredArray));
    dispatch(stopLoading());
  } catch (err) {
    dispatch(stopLoading());
    throw new Error(err);
  }
};

export const loadSwipeHistory = (_id, matches) => async dispatch => {
  try {
    dispatch(startLoading());
    const response = await authRequest(`relations/${_id}`);
    const matchedUsers = [...new Set(matches.map(match => match.userData._id))];
    const filteredArray = response.data.filter(
      swipe => !matchedUsers.includes(swipe.userData._id),
    );
    dispatch(setSwipeHistory(filteredArray));
    dispatch(stopLoading());
  } catch (err) {
    dispatch(stopLoading());
    throw new Error(err);
  }
};

export const loadUserDetais = _id => async dispatch => {
  try {
    dispatch(startLoading());
    const response = await authRequest(`users/${_id}`);
    dispatch(setUserDetails(response.data));
    dispatch(stopLoading());
  } catch (err) {
    dispatch(stopLoading());
    throw new Error(err);
  }
};

export const switchRelationType =
  ({ relationId, userId, newType }) =>
  async dispatch => {
    try {
      dispatch(startSaving());
      await authRequest(
        'relations/switchRelationType',
        { relationId, userId, newType },
        'PUT',
      );
      dispatch(changeRelationType({ relationId, userId, newType }));
      dispatch(stopSaving());
    } catch (err) {
      dispatch(stopSaving());
      throw new Error(err);
    }
  };

export const {
  setReceivedLikes,
  setSwipeHistory,
  startLoading,
  stopLoading,
  startSaving,
  stopSaving,
  setUserDetails,
  removeSwipeHistoryItem,
  removeReceivedLikesItem,
  changeRelationType,
} = matchesSlice.actions;
export default matchesSlice.reducer;
