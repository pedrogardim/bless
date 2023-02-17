import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import config from '../config';
import { getExpoPushToken } from '../utils/notificationsUtils';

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
    const response = await axios.get(`${config.apiUrl}/users/${_id}`);
    dispatch(setUser(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const loginSignup =
  ({ key, userData }) =>
  async dispatch => {
    try {
      const response = await axios.post(`${config.apiUrl}/users/loginSignup`, {
        key,
        userData,
      });
      if (response.data !== null) {
        dispatch(setUser(response.data));
      }
    } catch (err) {
      throw new Error(err);
    }
  };

const sendCreateUserRequest = async userData => {
  try {
    const response = await axios.post(`${config.apiUrl}/users`, { userData });
    return response.data;
  } catch (err) {
    throw new Error(err);
  }
};

export const createUser = userData => async dispatch => {
  const user = await sendCreateUserRequest(userData);
  dispatch(setUser(user));
};

export const updateUser = (_id, userData) => async dispatch => {
  try {
    const response = await axios.put(`${config.apiUrl}/users/${_id}`, {
      userData,
    });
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
  const response = await axios.put(`${config.apiUrl}/users/${userData._id}`, {
    userData: newUser,
  });
  if (response.status === '200') {
    console.log('token removed on db');
  }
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
