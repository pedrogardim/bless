import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import SwipeScreen from './SwipeScreen/SwipeScreen';
import ProfileScreen from './ProfileScreen/ProfileScreen';
import ChatListScreen from './ChatScreen/ChatListScreen/ChatListScreen';

import { useTabsConfig } from './useTabsConfig';
import useUpdateLocation from './useUpdateLocation';

const Tab = createMaterialTopTabNavigator();

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const tabsOptions = useTabsConfig();
  useUpdateLocation();

  return (
    <Tab.Navigator
      initialRouteName="Swipe"
      screenOptions={tabsOptions.all}
      style={{ marginTop: insets.top }}>
      <Tab.Screen name="Profile" options={tabsOptions.profile}>
        {props => <ProfileScreen {...props} mainNavigation={navigation} />}
      </Tab.Screen>
      <Tab.Screen name="Swipe" options={tabsOptions.home}>
        {props => <SwipeScreen {...props} mainNavigation={navigation} />}
      </Tab.Screen>
      <Tab.Screen name="Chat" options={tabsOptions.chat}>
        {props => <ChatListScreen {...props} mainNavigation={navigation} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default HomeScreen;
