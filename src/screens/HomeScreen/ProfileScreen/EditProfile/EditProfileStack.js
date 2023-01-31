import { createNativeStackNavigator } from '@react-navigation/native-stack';

import getEditProfileRoutes from './editProfileRoutes';

const Stack = createNativeStackNavigator();

const EditProfileStack = ({ navigation }) => {
  const { routes, screenOptions } = getEditProfileRoutes(navigation);

  return (
    <Stack.Navigator
      initialRouteName="MainProfile"
      screenOptions={screenOptions}>
      {routes.map(route => (
        <Stack.Screen
          name={route.name}
          options={route.options}
          key={route.name}>
          {props => <route.component {...props} mainNavigation={navigation} />}
        </Stack.Screen>
      ))}
    </Stack.Navigator>
  );
};

export default EditProfileStack;
