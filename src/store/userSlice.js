import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { config } from "../config";


export const userSlice = createSlice({
  name: "user", 
  initialState: { },
  reducers: {
    storeUser: (state, action) => {
      state.user = action.payload;
    }
  }
});

export const getUser = (_id) => async (dispatch) => {
  try {
    const response = await axios.get(`${config.apiUrl}/users/${_id}`);
    dispatch(storeUser(response.data));
  } catch (err) {
    throw new Error(err);
  }
};

export const saveUser = (_id, userData, upsert = false) => async (dispatch) => {
    try {
      const response = await axios.post(`${config.apiUrl}/users`, { _id, userData, upsert });
      dispatch(storeUser(userData));
    } catch (err) {
      throw new Error(err);
    }
  };

export const { storeUser } = userSlice.actions;
export default userSlice.reducer;
