import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import routes from './main-nav-routes';

const Stack = createNativeStackNavigator();

const AppContent = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const screenOptions = {
    headerTintColor: colors.primary,
    headerBackTitle: t('navigation.back'),
    headerTitleStyle: {
      color: 'dimGray',
    },
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={screenOptions}
      >
        {routes.map((route) => (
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
