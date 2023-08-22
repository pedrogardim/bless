import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface appStatusState {
  appStatus: {
    [key: string]: any;
    onboardingCompleted: boolean;
    //timestamp
    lastClaimed: number;
  };
}

const appStatusSlice = createSlice({
  name: 'appStatus',
  initialState: {
    appStatus: {
      onboardingCompleted: false,
      lastClaimed: 0
    }
  } as appStatusState,
  reducers: {
    setAppStatusVar(state, action: PayloadAction<{ [key: string]: any }>) {
      state.appStatus[action.payload.key] = action.payload.value;
    },
    clearAppStatus(state) {
      state.appStatus = {
        onboardingCompleted: false,
        lastClaimed: 0
      };
    }
  }
});

export const { setAppStatusVar, clearAppStatus } = appStatusSlice.actions;
export default appStatusSlice.reducer;
