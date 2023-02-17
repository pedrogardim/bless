import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice } from '@reduxjs/toolkit';
import { getExpoPushToken } from '../utils/notificationsUtils';
import { httpRequest, authRequest } from '../utils/http';
import { setAppStatusVar } from './appStatusSlice';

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
        { key, userData },
        'POST',
      );
      if (response.data?.user) {
        await AsyncStorage.setItem('jwtToken', response.data.jwtToken);
        await dispatch(setUser(response.data.user));
        dispatch(
          setAppStatusVar({
            key: 'tokenExpired',
            value: false,
          }),
        );
      }
    } catch (err) {
      throw new Error(err);
    }
  };

export const updateUser = (_id, userData) => async dispatch => {
  try {
    await authRequest(`users/${_id}`, { userData }, 'PUT');
    dispatch(setUser(userData));
  } catch (err) {
    throw new Error(err);
  }
};

export const logoutUser = userData => async dispatch => {
  dispatch(setUser({ ...userData, _id: null }));
  const token = await getExpoPushToken();
  const newUser = {
    ...userData,
    expoPushTokens: userData.expoPushTokens.filter(e => e !== token),
  };
<<<<<<< HEAD
<<<<<<< HEAD
  await authRequest(`users/${userData._id}`, { userData: newUser }, 'PUT');
  await AsyncStorage.removeItem('jwtToken');
  dispatch(
    setAppStatusVar({
      key: 'tokenExpired',
      value: true,
    }),
  );
};

export const deleteUser = userId => async dispatch => {
  try {
    dispatch(setUser({}));
    const response = await authRequest(`users/${userId}`, null, 'DELETE');
    return response.data;
  } catch (err) {
    throw new Error(err);
=======
  const response = await authRequest(`${config.apiUrl}/users/${userData._id}`, {
    userData: newUser,
  });
  if (response.status === '200') {
    console.log('token removed on db');
>>>>>>> 14792d6 (WIP jwt token)
  }
  // await AsyncStorage.removeItem('jwtToken');
=======
  await authRequest(`users/${userData._id}`, { userData: newUser }, 'PUT');
  await AsyncStorage.removeItem('jwtToken');
>>>>>>> 478d7ef (implement jwt token)
};

export const { setUser } = appUserSlice.actions;
export default appUserSlice.reducer;
