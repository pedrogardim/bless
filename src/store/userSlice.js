import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { config } from '../config';

export const userSlice = createSlice({
  name: 'user',
  initialState: { user: {} },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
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

export const saveUser =
  (_id, userData, upsert = false) =>
  async dispatch => {
    try {
      const response = await axios.post(`${config.apiUrl}/users`, {
        _id,
        userData,
        upsert,
      });
      dispatch(storeUser(userData));
    } catch (err) {
      throw new Error(err);
    }
  };

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
