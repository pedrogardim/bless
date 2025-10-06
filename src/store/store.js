import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { setupListeners } from "@reduxjs/toolkit/query";
// import thunk from 'redux-thunk';

import AsyncStorage from "@react-native-async-storage/async-storage";

import { persistReducer, persistStore } from "redux-persist";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

// Reducers migrados a Supabase + React Query:
// - relationsReducer -> useRelations hook
// - profilingReducer -> useProfiling hook
// - relationApi -> useRelations hook

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  // Reducers migrados a Supabase + React Query
  // relations: relationsReducer, -> useRelations hook
  // profilingUser: profilingReducer, -> useProfiling hook
  // [relationApi.reducerPath]: relationApi.reducer, -> useRelations hook
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ["persist/PERSIST"],
      },
    }),
  // relationApi.middleware removido - migrado a useRelations hook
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
