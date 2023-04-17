import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native';
import * as Linking from 'expo-linking';
import Constants from 'expo-constants';
import { useSelector } from 'react-redux';
import { getLocales } from 'expo-localization';
import moment from 'moment';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import useRoutes from './routes/useRoutes';
import { theme } from './ui/ThemeProvider';
import { NewMatchModal, PayWallModal } from '@components';

const { deepLinkingDomain } = Constants.expoConfig.extra;

export const navigationRef = createNavigationContainerRef();
export const Stack = createNativeStackNavigator();

const AppContent = () => {
  const { routes, screenOptions } = useRoutes();

  const {
    payWallModalOpen,
    newMatchModal: { open: newMatchModalOpen },
  } = useSelector((state: any) => state.appStatus);

  const linking = {
    prefixes: [Linking.createURL('/'), deepLinkingDomain],
    config: {
      screens: {},
    },
  };

  useEffect(() => {
    moment.locale(getLocales()[0].languageCode);
  }, []);

  return (
    <>
      <SafeAreaView />
      <NavigationContainer theme={theme} ref={navigationRef} linking={linking}>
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
