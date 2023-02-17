import React, { useEffect } from 'react';
import moment from 'moment';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
export const navigationRef = createNavigationContainerRef();

import useRoutes from './routes/useRoutes';

import { theme } from './ui/ThemeProvider';
import { NewMatchModal } from '@ui/components';
import { getLocales } from 'expo-localization';

export const Stack = createNativeStackNavigator();
<<<<<<< HEAD

export const navigate = (name: string, params: any) => {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
};
=======
>>>>>>> 478d7ef (implement jwt token)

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
