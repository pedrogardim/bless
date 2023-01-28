import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { persistReducer, persistStore } from 'redux-persist';
import thunk from 'redux-thunk';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import counterReducer from './counterSlice';
import userReducer from './userSlice';

const persistConfig = {
  key: 'counter',
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  counter: persistReducer(persistConfig, counterReducer),
  user: persistReducer(persistConfig, userReducer),
});

const store = configureStore({
  reducer: rootReducer,
  middleware: [thunk],
});

const persistor = persistStore(store);

export const StoreProvider = ({ children }) => (
  <Provider store={store}>
    <PersistGate
      loading={null}
      persistor={persistor}
    >
      {children}
    </PersistGate>
  </Provider>
);
