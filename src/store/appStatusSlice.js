import { createSlice } from '@reduxjs/toolkit';

const appStatusSlice = createSlice({
  name: 'appStatus',
  initialState: { appStatus: {} },
  reducers: {
    setAppStatusVar: (state, action) => {
      state.appStatus[action.payload.key] = action.payload.value;
    },
  },
});

export const { setAppStatusVar } = appStatusSlice.actions;
export default appStatusSlice.reducer;
