import { createApi } from '@reduxjs/toolkit/query/react';
import { authBaseQuery } from 'utils/http';

export const referralListApi = createApi({
  reducerPath: 'referralListApi',
  baseQuery: authBaseQuery,
  endpoints: builder => ({
    getReferralList: builder.query({
      query: _id => `rewards/getReferrals/${_id}`
    })
  })
});

export const { useGetReferralListQuery } = referralListApi;
