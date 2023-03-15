import React, { useEffect } from 'react';
import { Platform } from 'react-native';

import { useSelector } from 'react-redux';
import moment from 'moment';
import Purchases from 'react-native-purchases';
import Constants from 'expo-constants';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
export const navigationRef = createNavigationContainerRef();

import useRoutes from './routes/useRoutes';

import { theme } from './ui/ThemeProvider';
import { NewMatchModal, PayWallModal } from '@ui/components';
import { getLocales } from 'expo-localization';

export const Stack = createNativeStackNavigator();

const { iosRevCatKey, androidRevCatKey } =
  Constants.expoConfig.extra.revenuecatCredentials;

const AppContent = () => {
  const { routes, screenOptions } = useRoutes();
  const {
    payWallModalOpen,
    newMatchModal: { open: newMatchModalOpen },
  } = useSelector((state: any) => state.appStatus);

  useEffect(() => {
    moment.locale(getLocales()[0].languageCode);
    Purchases.setDebugLogsEnabled(true);
    if (Platform.OS === 'android') {
      Purchases.configure({ apiKey: androidRevCatKey });
    } else {
      Purchases.configure({ apiKey: iosRevCatKey });
    }
  }, []);

  return (
    <>
      <NavigationContainer theme={theme} ref={navigationRef}>
        <Stack.Navigator initialRouteName="Login" screenOptions={screenOptions}>
          {routes.map(route => (
            <Stack.Screen
              key={route.name}
              name={route.name}
              component={route.component}
              options={route.options}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
      {newMatchModalOpen && <NewMatchModal navigation={navigationRef} />}
      {payWallModalOpen && <PayWallModal />}
    </>
  );
};

export default AppContent;
