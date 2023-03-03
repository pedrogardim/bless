import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface appStatusState {
  appStatus: {
    [key: string]: any;
    swipesLeft: number | string;
  };
  newMatchModal: {
    open: boolean;
    matchId: null | string;
    userData: {
      [key: string]: any;
    };
  };
  upgradePlanModalOpen: boolean;
}

const appStatusSlice = createSlice({
  name: 'appStatus',
  initialState: {
    appStatus: {
      swipesLeft: 10,
    },
    newMatchModal: { open: false, matchId: null, userData: {} },
    upgradePlanModalOpen: false,
  } as appStatusState,
  reducers: {
    setAppStatusVar(state, action: PayloadAction<{ [key: string]: any }>) {
      state.appStatus[action.payload.key] = action.payload.value;
    },
    updateSwipesLeft(state, action) {
      state.appStatus.swipesLeft = action.payload;
    },
    decrementSwipeCount(state) {
      if (state.appStatus.swipesLeft !== 'unlimited') {
        (state.appStatus.swipesLeft as number)--;
      }
    },
    clearAppStatus(state) {
      state.appStatus = {
        swipesLeft: 10,
      };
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
    openUpgradePlanModal(state) {
      state.upgradePlanModalOpen = true;
    },
    closeUpgradePlanModal(state) {
      state.upgradePlanModalOpen = false;
    },
  },
});

export const {
  setAppStatusVar,
  clearAppStatus,
  openNewMatchModal,
  closeNewMatchModal,
  updateSwipesLeft,
  decrementSwipeCount,
  openUpgradePlanModal,
  closeUpgradePlanModal,
} = appStatusSlice.actions;
export default appStatusSlice.reducer;
