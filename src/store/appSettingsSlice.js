import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';

export const appSettingsSlice = createSlice({
  name: 'appSettings',
  initialState: { appSettings: [] },
  reducers: {
    storeSettings(state, action) {
      state.appSettings = action.payload;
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

export const { storeSettings } = appSettingsSlice.actions;
export default appSettingsSlice.reducer;
