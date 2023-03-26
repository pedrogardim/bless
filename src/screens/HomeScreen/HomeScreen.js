import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import SwipeScreen from './SwipeScreen/SwipeScreen';
import ProfileScreen from './ProfileScreen/ProfileScreen';
import ChatListScreen from './ChatScreen/ChatListScreen/ChatListScreen';

import { useTabsConfig } from '@hooks/useTabsConfig';
import useAppInit from '@hooks/useAppInit';

const Tab = createMaterialTopTabNavigator();

const HomeScreen = ({ navigation, route }) => {
  const tabsOptions = useTabsConfig();
  useAppInit({ navigation });

  return (
    <Tab.Navigator
      initialRouteName="Swipe"
      screenOptions={{ ...tabsOptions.all }}
    >
      <Tab.Screen name="Profile" options={tabsOptions.profile}>
        {props => (
          <ProfileScreen
            {...props}
            mainNavigation={navigation}
            mainRoute={route}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Swipe" options={tabsOptions.home}>
        {props => (
          <SwipeScreen
            {...props}
            mainNavigation={navigation}
            mainRoute={route}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Chat" options={tabsOptions.chat}>
        {props => (
          <ChatListScreen
            {...props}
            mainNavigation={navigation}
            mainRoute={route}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default HomeScreen;
