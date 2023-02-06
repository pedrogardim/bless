import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const settingsSlice = createSlice({
  name: 'settings',
  initialState: { settings: [] },
  reducers: {
    storeSettings(state, action) {
      state.settings = action.payload;
    },
  },
});

export const loadSettings = _id => async dispatch => {
  try {
    const response = await axios.get(`${config.apiUrl}/settings`);
    await dispatch(storeSettings(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const { storeSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
