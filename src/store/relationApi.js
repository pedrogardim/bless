import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const relationApi = createApi({
  reducerPath: 'relationApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getReceivedLikes: builder.query({
      query: _id => `relations/getReceivedLikes/${_id}`
    })
  })
});

export const { useGetReceivedLikesQuery } = relationApi;
