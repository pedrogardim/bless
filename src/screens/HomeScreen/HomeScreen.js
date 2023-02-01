import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import SwipeScreen from './SwipeScreen/SwipeScreen';
import ProfileScreen from './ProfileScreen/ProfileScreen';
import ChatListScreen from './ChatScreen/ChatListScreen/ChatListScreen';

import { getTabsConfig } from './config';

const Tab = createMaterialTopTabNavigator();

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const tabOpt = getTabsConfig();

  return (
    <Tab.Navigator
      initialRouteName="Swipe"
      screenOptions={tabOpt.all}
      style={{ marginTop: insets.top }}>
      <Tab.Screen name="Profile" options={tabOpt.profile}>
        {props => <ProfileScreen {...props} mainNavigation={navigation} />}
      </Tab.Screen>
      <Tab.Screen name="Swipe" options={tabOpt.home}>
        {props => <SwipeScreen {...props} mainNavigation={navigation} />}
      </Tab.Screen>
      <Tab.Screen name="Chat" options={tabOpt.chat}>
        {props => <ChatListScreen {...props} mainNavigation={navigation} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default HomeScreen;
