import { createSlice } from '@reduxjs/toolkit';

const profilingSlice = createSlice({
  name: 'profiling',
  initialState: { profilingUser: {} },
  reducers: {
    setProfilingUser(state, action) {
      state.profilingUser = action.payload;
    },
    setProfilingUserKey(state, action) {
      const { key, value } = action.payload;
      console.log('>>> Slice', key, value);
      if (
        key === 'name' ||
        key === 'lastname' ||
        key === 'location' ||
        key === 'expoPushTokens'
      ) {
        state.profilingUser[key] = value;
      } else if (key === 'relationship') {
        state.profilingUser.preferences[key] = value;
      } else {
        state.profilingUser.profile[key] = value;
      }
    },
  },
});

export const { setProfilingUser, setProfilingUserKey } = profilingSlice.actions;
export default profilingSlice.reducer;
