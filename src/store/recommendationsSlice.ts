import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from 'types/store';
import { UserRecommendation } from 'types/user';
import { authRequest } from 'utils/http';

export const fetchRecommendations = createAsyncThunk(
  'recommendations/fetchRecommendations',
  async (sortMode: string, { getState }) => {
    //TODO: implement sortMode
    const userData = (getState() as RootState).appUser.appUser;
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
}

export const recommendationsSlice = createSlice({
  name: 'recommendations',
  initialState: {
    recommendations: [],
    isLoading: false
  } as RecommendationsState,
  reducers: {
    removeRecommendation: (state, action) => {
      state.recommendations = state.recommendations.filter(
        (rec: UserRecommendation) => rec._id !== action.payload
      );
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
      })
      .addCase(fetchRecommendations.rejected, state => {
        state.isLoading = false;
      });
  }
});

export const { removeRecommendation } = recommendationsSlice.actions;

export default recommendationsSlice.reducer;
