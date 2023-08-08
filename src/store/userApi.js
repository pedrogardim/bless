import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getUserProfile: builder.query({
      query: ({ _id, targetId }) => {
        return `users/profile/${_id}/${targetId}`;
      }
    })
  })
});

export const { useGetUserProfileQuery } = userApi;
