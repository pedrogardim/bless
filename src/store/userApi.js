import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getUserProfile: builder.query({
      query: _id => `users/${_id}`
    })
  })
});

export const { useGetUserProfileQuery } = userApi;
