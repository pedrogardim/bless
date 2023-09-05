import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from 'types/store';
import { UserRecommendation } from 'types/user';
import { authRequest } from 'utils/http';

export const fetchRecommendations = createAsyncThunk(
  'recommendations/fetchRecommendations',
  async (newSortMode: string | undefined, { getState, dispatch }) => {
    const userData = (getState() as RootState).appUser.appUser;
    const sortMode =
      newSortMode || (getState() as RootState).recommendations.sortMode;
    if (!userData || !userData._id) return;
    const response = await authRequest(
      'recommendations/getRecommendations',
      { userData, sortMode },
      'POST'
    );
    return response.data;
  }
);

interface RecommendationsState {
  recommendations: UserRecommendation[];
  isLoading: boolean;
  sortMode: 'affinity' | 'distance';
  firstTimeFetched: boolean;
}

export const recommendationsSlice = createSlice({
  name: 'recommendations',
  initialState: {
    recommendations: [],
    isLoading: false,
    sortMode: 'affinity',
    firstTimeFetched: false
  } as RecommendationsState,
  reducers: {
    removeRecommendation: (state, action) => {
      state.recommendations = state.recommendations.filter(
        (rec: UserRecommendation) => rec._id !== action.payload
      );
    },
    setSortMode: (state, action) => {
      state.sortMode = action.payload;
    },
    resetRecommendationsSlice: state => {
      state.recommendations = [];
      state.isLoading = false;
      state.sortMode = 'affinity';
      state.firstTimeFetched = false;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchRecommendations.pending, state => {
        state.isLoading = true;
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.recommendations = action.payload;
        state.firstTimeFetched = true;
      })
      .addCase(fetchRecommendations.rejected, state => {
        state.isLoading = false;
      });
  }
});

export const { removeRecommendation, setSortMode, resetRecommendationsSlice } =
  recommendationsSlice.actions;

export default recommendationsSlice.reducer;
