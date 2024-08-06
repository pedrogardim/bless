import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface appStatusState {
  appStatus: {
    [key: string]: any;
    onboardingCompleted: boolean;
    //timestamp
    nextClaim: number;
    lowEnergyFreeModalShown: boolean;
    lowEnergyGoldModalShown: boolean;
    lastSeenTimestamps: {
      [key: string]: number;
    };
    badgeCounters: {
      [key: string]: number;
    };
  };
}

const appStatusSlice = createSlice({
  name: 'appStatus',
  initialState: {
    appStatus: {
      onboardingCompleted: false,
      nextClaim: 0,
      lowEnergyFreeModalShown: false,
      lowEnergyGoldModalShown: false,
      lastSeenTimestamps: {},
      badgeCounters: {}
    }
  } as appStatusState,
  reducers: {
    setAppStatusVar(state, action: PayloadAction<{ [key: string]: any }>) {
      state.appStatus[action.payload.key] = action.payload.value;
    },
    checkScreenAsSeen(state, action: PayloadAction<string>) {
      if (!state.appStatus.lastSeenTimestamps) {
        state.appStatus.lastSeenTimestamps = {};
      }
      state.appStatus.lastSeenTimestamps[action.payload] = Date.now();
      state.appStatus.badgeCounters[action.payload] = 0;
    },
    updateBadgeCounter(
      state,
      action: PayloadAction<{ badge: string; count: number }>
    ) {
      if (!state.appStatus.badgeCounters) {
        state.appStatus.badgeCounters = {};
      }
      state.appStatus.badgeCounters[action.payload.badge] =
        action.payload.count;
    },
    clearAppStatus(state) {
      state.appStatus = {
        onboardingCompleted: false,
        nextClaim: 0,
        lowEnergyFreeModalShown: false,
        lowEnergyGoldModalShown: false,
        lastSeenTimestamps: {},
        badgeCounters: {}
      };
    }
  }
});

export const {
  setAppStatusVar,
  clearAppStatus,
  checkScreenAsSeen,
  updateBadgeCounter
} = appStatusSlice.actions;
export default appStatusSlice.reducer;
