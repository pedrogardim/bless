import { createSlice } from '@reduxjs/toolkit';
import { authRequest } from '../utils/http';

export const adsSlice = createSlice({
  name: 'ads',
  initialState: { ads: [] },
  reducers: {
    storeAds(state, action) {
      state.ads = action.payload;
    },
  },
});

export const loadAds = _id => async dispatch => {
  try {
    const response = await authRequest('ads');
    await dispatch(storeAds(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const { storeAds } = adsSlice.actions;
export default adsSlice.reducer;
