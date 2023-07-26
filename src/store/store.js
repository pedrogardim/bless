import React from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { setupListeners } from '@reduxjs/toolkit/query';
// import thunk from 'redux-thunk';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { persistReducer, persistStore } from 'redux-persist';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import appStatusReducer from './appStatusSlice';
import appSettingsReducer from './appSettingsSlice';
import appUserReducer from './appUserSlice';
import messagesReducer from './messagesSlice';
import matchesReducer from './matchesSlice';
import cardsReducer from './cardsSlice';
import adsReducer from './adsSlice';
import relationsReducer from './relationsSlice';
import profilingReducer from './profilingSlice';

import { userApi } from './userApi';
import { matchApi } from './matchApi';
import { relationApi } from './relationApi';
import { recommendationApi } from './recommendationApi';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage
};

const rootReducer = combineReducers({
  appStatus: persistReducer(persistConfig, appStatusReducer),
  appUser: persistReducer(persistConfig, appUserReducer),
  appSettings: persistReducer(persistConfig, appSettingsReducer),
  messages: messagesReducer,
  matches: matchesReducer,
  cards: cardsReducer,
  ads: adsReducer,
  relations: relationsReducer,
  profilingUser: profilingReducer,
  [userApi.reducerPath]: userApi.reducer,
  [matchApi.reducerPath]: matchApi.reducer,
  [relationApi.reducerPath]: relationApi.reducer,
  [recommendationApi.reducerPath]: recommendationApi.reducer
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['persist/PERSIST']
      }
    })
      .concat(userApi.middleware)
      .concat(matchApi.middleware)
      .concat(relationApi.middleware)
      .concat(recommendationApi.middleware)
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
