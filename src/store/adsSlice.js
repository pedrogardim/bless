import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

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
    const response = await axios.get(`${config.apiUrl}/ads`);
    await dispatch(storeAds(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const { storeAds } = adsSlice.actions;
export default adsSlice.reducer;
