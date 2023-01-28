import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { REHYDRATE } from "redux-persist";
import { config } from "../config";

// Define a service using a base URL and expected endpoints
export const matchApi = createApi({
  reducerPath: "matchesApi",
  baseQuery: fetchBaseQuery({ baseUrl: config.apiUrl }),
  refetchOnReconnect: true,

  extractRehydrationInfo(action, { reducerPath }) {
    if (action.type === REHYDRATE) {
      return action.payload[reducerPath];
    }
  },

  endpoints: (builder) => ({
    getMatchesByUserId: builder.query({
      query: (_id) => `matches/getByUserId/${_id}`,
    }),
  }),
});

export const { useGetMatchesByUserIdQuery } = matchApi;
