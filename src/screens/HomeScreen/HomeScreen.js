import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import SwipeScreen from './SwipeScreen/SwipeScreen';
import ProfileScreen from './ProfileScreen/ProfileScreen';
import ChatScreen from './ChatScreen/ChatScreen';

import { getTabsConfig } from './config';

const Tab = createMaterialTopTabNavigator();

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const tabOpt = getTabsConfig();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={tabOpt.all}
      style={{ marginTop: insets.top }}
    >
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={tabOpt.profile}
      />
      <Tab.Screen
        name="Swipe"
        component={SwipeScreen}
        options={tabOpt.home}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={tabOpt.chat}
      />
    </Tab.Navigator>
  );
};

export default HomeScreen;
