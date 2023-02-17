import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';
import { getExpoPushToken } from '../utils/notificationsUtils';
import { httpRequest, authRequest } from '../utils/http';

export const appUserSlice = createSlice({
  name: 'appUser',
  initialState: { appUser: {} },
  reducers: {
    setUser(state, action) {
      state.appUser = action.payload;
    },
  },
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
        {
          key,
          userData,
        },
        'POST',
      );
      if (response.data?.user) {
        dispatch(setUser(response.data.user));
        await AsyncStorage.setItem('jwtToken', response.data.jwtToken);
      }
    } catch (err) {
      throw new Error(err);
    }
  };

export const updateUser = (_id, userData) => async dispatch => {
  try {
    const response = await authRequest(
      `users/${_id}`,
      {
        userData,
      },
      'PUT',
    );
    if (response.status === '200') {
      console.log('user changed on db');
    }
    dispatch(setUser(userData));
  } catch (err) {
    throw new Error(err);
  }
};

export const logoutUser = userData => async dispatch => {
  dispatch(setUser({}));
  const token = await getExpoPushToken();
  const newUser = {
    ...userData,
    expoPushTokens: userData.expoPushTokens.filter(e => e !== token),
  };
  const response = await authRequest(`${config.apiUrl}/users/${userData._id}`, {
    userData: newUser,
  });
  if (response.status === '200') {
    console.log('token removed on db');
  }
  // await AsyncStorage.removeItem('jwtToken');
};

export const deleteUser = userId => async dispatch => {
  try {
    dispatch(setUser({}));
    const response = await axios.delete(`${config.apiUrl}/users/${userId}`);
    return response.data;
  } catch (err) {
    throw new Error(err);
  }
};

export const { setUser } = appUserSlice.actions;
export default appUserSlice.reducer;
