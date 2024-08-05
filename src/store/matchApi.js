import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const matchApi = createApi({
  reducerPath: 'matchApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getUserMatches: builder.query({
      query: _id => `matches/getByUserId/${_id}`
    })
  })
});

export const { useGetUserMatchesQuery, useLazyGetUserMatchesQuery } = matchApi;
