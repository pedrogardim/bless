import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from 'utils/http';

export const matchesSlice = createSlice({
  name: 'relations',
  initialState: {
    receivedLikes: [],
    likes: [],
    dislikes: [],
    isLoading: true,
    isSaving: false,
    userDetails: null
  },
  reducers: {
    setReceivedLikes(state, action) {
      state.receivedLikes = action.payload;
    },
    setLikes(state, action) {
      state.likes = action.payload;
    },
    setDislikes(state, action) {
      state.dislikes = action.payload;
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
        item => item._id !== action.payload
      );
    },
    removeSwipeHistoryItem(state, action) {
      const { type, itemId } = action.payload;
      state[type] = state[type].filter(item => item.userData._id !== itemId);
    },
    changeRelationType(state, action) {
      const { userId, newType } = action.payload;
      const targetIndex = state.swipeHistory.findIndex(
        item => item.userData._id === userId
      );
      state.swipeHistory[targetIndex].type = newType;
    }
  }
});

export const loadReceivedLikes = (_id, matches) => async dispatch => {
  try {
    dispatch(startLoading());
    const response = await authRequest(`relations/getReceivedLikes/${_id}`);
    dispatch(setReceivedLikes(response.data));
    dispatch(stopLoading());
  } catch (err) {
    dispatch(stopLoading());
    throw new Error(err);
  }
};

export const loadSwipeHistory = (_id, type) => async dispatch => {
  try {
    dispatch(startLoading());
    const response = await authRequest(`relations/${_id}/${type}`);
    if (type === 'like') {
      dispatch(setLikes(response.data));
    } else {
      dispatch(setDislikes(response.data));
    }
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
        'PUT'
      );
      dispatch(changeRelationType({ relationId, userId, newType }));
      dispatch(stopSaving());
    } catch (err) {
      dispatch(stopSaving());
      throw new Error(err);
    }
  };

export const undoRelation =
  (userId, itemId, type, matchId) => async dispatch => {
    try {
      const response = await authRequest(
        'relations/undoRelation',
        { userId, itemId, matchId },
        'PUT'
      );
      dispatch(removeSwipeHistoryItem({ type, itemId }));
      if (matchId) {
        dispatch(loadMatches(userId));
      }
      return response;
    } catch (err) {
      throw new Error(err);
    }
  };

export const {
  setReceivedLikes,
  setLikes,
  setDislikes,
  startLoading,
  stopLoading,
  startSaving,
  stopSaving,
  setUserDetails,
  removeSwipeHistoryItem,
  removeReceivedLikesItem,
  changeRelationType
} = matchesSlice.actions;
export default matchesSlice.reducer;
