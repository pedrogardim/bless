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
import messagesReducer from './messagesSlice';
import cardsReducer from './cardsSlice';
import adsReducer from './adsSlice';
import relationsReducer from './relationsSlice';
import profilingReducer from './profilingSlice';

import { relationApi } from './relationApi';
import { referralListApi } from './referralListApi';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage
};

const rootReducer = combineReducers({
  appStatus: persistReducer(persistConfig, appStatusReducer),
  appUser: persistReducer(persistConfig, appUserReducer),
  appSettings: persistReducer(persistConfig, appSettingsReducer),
  messages: messagesReducer,
  cards: cardsReducer,
  ads: adsReducer,
  relations: relationsReducer,
  profilingUser: profilingReducer,
  [relationApi.reducerPath]: relationApi.reducer,
  [referralListApi.reducerPath]: referralListApi.reducer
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
      .concat(relationApi.middleware)
      .concat(referralListApi.middleware)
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
