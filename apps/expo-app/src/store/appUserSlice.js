import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { createSlice } from '@reduxjs/toolkit';
import * as Notifications from 'expo-notifications';
import { getExpoPushToken } from 'utils/notificationsUtils';
import { httpRequest, authRequest } from 'utils/http';
import { setAppStatusVar, clearAppStatus } from './appStatusSlice';
import { resetRecommendationsSlice } from './recommendationsSlice';

export const appUserSlice = createSlice({
  name: 'appUser',
  initialState: { appUser: { _id: '' } },
  reducers: {
    setUser(state, action) {
      state.appUser = action.payload;
    },
    setUserEnergy(state, action) {
      state.appUser.energyLevel = action.payload;
    }
  }
});

export const loadUser = _id => async dispatch => {
  try {
    const response = await authRequest(`users/${_id}`);
    dispatch(setUser(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const loginSignup =
  ({ key, userData }) =>
  async dispatch => {
    try {
      const response = await httpRequest(
        'auth/loginSignup',
        { key, userData: { ...userData, platform: Platform.OS } },
        'POST'
      );

      await AsyncStorage.setItem('jwtToken', response.data.jwtToken);
      if (response.data?.user) {
        await dispatch(setUser(response.data.user));
      }
    } catch (err) {
      throw new Error(err);
    }
  };

export const updateUser = (_id, userData) => async dispatch => {
  try {
    if (!_id || !userData) return;
    await authRequest(`users/${_id}`, { userData }, 'PUT');
    dispatch(setUser(userData));
  } catch (err) {
    throw new Error(err);
  }
};

export const updateUserEnergy = (_id, energyLevel) => async dispatch => {
  try {
    // await authRequest(`users/energy/${_id}`, { energyLevel }, 'PUT'); TEMP!
    dispatch(setUserEnergy(energyLevel));
  } catch (err) {
    throw new Error(err);
  }
};

export const logoutUser = userData => async dispatch => {
  try {
    dispatch(setUser({ ...userData, _id: null }));
    const token = await getExpoPushToken();
    const newUser = {
      ...userData,
      expoPushTokens: userData.expoPushTokens.filter(e => e !== token)
    };

    await authRequest(`users/${userData._id}`, { userData: newUser }, 'PUT');
    await AsyncStorage.removeItem('jwtToken');
    await Notifications.cancelAllScheduledNotificationsAsync();
    dispatch(resetRecommendationsSlice());
  } catch (err) {
    throw new Error(err);
  }
};

export const deleteUser = userId => async dispatch => {
  try {
    // TODO: [BD-159] Ao deletar user, relogar com Google, parar o Onboarding no meio, se entrar de novo, usa um _id velho (!!!)
    await dispatch(setUser({}));
    const response = await authRequest(`users/${userId}`, null, 'DELETE');
    await AsyncStorage.removeItem('jwtToken');
    await Notifications.cancelAllScheduledNotificationsAsync();
    dispatch(clearAppStatus());
    dispatch(resetRecommendationsSlice());
    return response.data;
  } catch (err) {
    throw new Error(err);
  }
};

export const { setUser, setUserEnergy } = appUserSlice.actions;
export default appUserSlice.reducer;
