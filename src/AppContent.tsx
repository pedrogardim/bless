import React, { useEffect } from 'react';
import moment from 'moment';

import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NewMatchModal } from '@ui/components';

import { getLocales } from 'expo-localization';
import useRoutes from './routes/useRoutes';

import { theme } from './ui/ThemeProvider';

const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

export const navigate = (name: string, params: any) => {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
};

const AppContent = () => {
  const { routes, screenOptions } = useRoutes();

  useEffect(() => {
    moment.locale(getLocales()[0].languageCode);
  }, []);

  return (
    <>
      <NavigationContainer theme={theme} ref={navigationRef}>
        <Stack.Navigator initialRouteName="Home" screenOptions={screenOptions}>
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
      <NewMatchModal navigation={navigationRef} />
    </>
  );
};

export default AppContent;
