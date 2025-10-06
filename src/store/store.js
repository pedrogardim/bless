import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { setupListeners } from "@reduxjs/toolkit/query";
// import thunk from 'redux-thunk';

import AsyncStorage from "@react-native-async-storage/async-storage";

import { persistReducer, persistStore } from "redux-persist";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import messagesReducer from "./messagesSlice";
import matchesReducer from "./matchesSlice";
import relationsReducer from "./relationsSlice";
import profilingReducer from "./profilingSlice";

import { matchApi } from "./matchApi";
import { relationApi } from "./relationApi";
import { referralListApi } from "./referralListApi";

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  messages: messagesReducer,
  matches: matchesReducer,
  relations: relationsReducer,
  profilingUser: profilingReducer,
  [matchApi.reducerPath]: matchApi.reducer,
  [relationApi.reducerPath]: relationApi.reducer,
  [referralListApi.reducerPath]: referralListApi.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ["persist/PERSIST"],
      },
    })
      .concat(matchApi.middleware)
      .concat(relationApi.middleware)
      .concat(referralListApi.middleware),
});

setupListeners(store.dispatch);

const persistorStore = persistStore(store);

export const StoreProvider = ({ children }) => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistorStore}>
      {children}
    </PersistGate>
  </Provider>
);
