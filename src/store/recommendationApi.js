import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const recommendationApi = createApi({
  reducerPath: 'recommendationApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getRecommendations: builder.query({
      query: body => ({
        url: 'recommendations/getRecommendations',
        method: 'POST',
        body
      })
    })
  })
});

export const { useGetRecommendationsQuery } = recommendationApi;
