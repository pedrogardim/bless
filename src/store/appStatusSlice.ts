import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface appStatusState {
  appStatus: {
    [key: string]: any;
    swipesLeft: number | string;
    onboardingCompleted: boolean;
    tutorialCompleted: boolean;
  };
  newMatchModal: {
    open: boolean;
    matchId: null | string;
    userData: {
      [key: string]: any;
    };
  };
  payWallModalOpen: boolean;
}

const appStatusSlice = createSlice({
  name: 'appStatus',
  initialState: {
    appStatus: {
      onboardingCompleted: false,
      tutorialCompleted: false,
      swipesLeft: 0,
    },
    newMatchModal: { open: false, matchId: null, userData: {} },
    payWallModalOpen: false,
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
        swipesLeft: 0,
        onboardingCompleted: false,
        tutorialCompleted: false,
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
    openPayWallModalModal(state) {
      state.payWallModalOpen = true;
    },
    closePayWallModalModal(state) {
      state.payWallModalOpen = false;
    },
    setTutorialCompleted(state) {
      state.appStatus.tutorialCompleted = true;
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
  openPayWallModalModal,
  closePayWallModalModal,
  setTutorialCompleted,
} = appStatusSlice.actions;
export default appStatusSlice.reducer;
