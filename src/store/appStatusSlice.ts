import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface appStatusState {
  appStatus: {
    [key: string]: any;
  };
  newMatchModal: {
    open: boolean;
    matchId: null | string;
    userData: {
      [key: string]: any;
    };
  };
}

const appStatusSlice = createSlice({
  name: 'appStatus',
  initialState: {
    appStatus: {},
    newMatchModal: { open: false, matchId: null, userData: {} },
  } as appStatusState,
  reducers: {
    setAppStatusVar(state, action: PayloadAction<{ [key: string]: any }>) {
      state.appStatus[action.payload.key] = action.payload.value;
    },
    clearAppStatus(state) {
      state.appStatus = {};
    },
    openNewMatchModal(state, action) {
      state.newMatchModal.open = true;
      state.newMatchModal.userData = action.payload.userData;
      state.newMatchModal.matchId = action.payload.matchId;
    },
    closeNewMatchModal(state) {
      state.newMatchModal.open = false;
      state.newMatchModal.userData = {};
      state.newMatchModal.matchId = null;
    },
  },
});

export const {
  setAppStatusVar,
  clearAppStatus,
  openNewMatchModal,
  closeNewMatchModal,
} = appStatusSlice.actions;
export default appStatusSlice.reducer;
