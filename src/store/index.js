import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { setupListeners } from '@reduxjs/toolkit/query';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import counterReducer from './counterSlice';
import appStatusReducer from './appStatusSlice';
import appUserReducer from './appUserSlice';
import messagesReducer from './messagesSlice';

import { matchApi } from './matchApi';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  counter: persistReducer(persistConfig, counterReducer),
  appStatus: persistReducer(persistConfig, appStatusReducer),
  appUser: persistReducer(persistConfig, appUserReducer),
  messages: messagesReducer,
  [matchApi.reducerPath]: matchApi.reducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(matchApi.middleware),
});

setupListeners(store.dispatch);

const persistor = persistStore(store);

export const StoreProvider = ({ children }) => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      {children}
    </PersistGate>
  </Provider>
);
