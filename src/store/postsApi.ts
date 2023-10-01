import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    addPost: builder.mutation({
      query: postData => ({
        url: 'posts',
        method: 'POST',
        body: { postData }
      })
    })
  })
});

export const { useAddPostMutation } = postsApi;
