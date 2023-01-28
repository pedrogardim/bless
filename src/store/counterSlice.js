import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    add(state) {
      state.value++;
    },
    subtract(state) {
      state.value--;
    },
  },
});

export const counterActions = counterSlice.actions;
export default counterSlice.reducer;
