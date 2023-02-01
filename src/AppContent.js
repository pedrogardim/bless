import React, { useEffect } from 'react';
import moment from 'moment';

import { getLocales } from 'expo-localization';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import getRoutes from './routes/mainRoutes';

const Stack = createNativeStackNavigator();

const AppContent = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const routes = getRoutes();

  const screenOptions = {
    headerTintColor: colors.primary,
    headerBackTitle: t('navigation.back'),
    headerTitleStyle: {
      color: 'dimGray',
    },
  };

  useEffect(() => {
    moment.locale(getLocales()[0].languageCode);
  }, []);

  return (
    <NavigationContainer>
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
  );
};

export default AppContent;
