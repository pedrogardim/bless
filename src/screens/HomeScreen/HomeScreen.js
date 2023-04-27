import React from 'react';
import { useSelector } from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SwipeScreen from './SwipeScreen/SwipeScreen';
import ProfileScreen from './ProfileScreen/ProfileScreen';
import ChatListScreen from './ChatScreen/ChatListScreen/ChatListScreen';
import ReceivedLikesScreen from './ReceivedLikesScreen/ReceivedLikesScreen/ReceivedLikesScreen';
import SwipeHistoryScreen from './SwipeHistoryScreen/SwipeHistoryScreen/SwipeHistoryScreen';

import { useTabsConfig } from '@hooks/useTabsConfig';
import useAppInit from '@hooks/useAppInit';

const Tab = createBottomTabNavigator();

const HomeScreen = ({ navigation, route }) => {
  const { isBlockedByAd } = useSelector(state => state.cards);
  const tabsOptions = useTabsConfig(isBlockedByAd);
  useAppInit({ navigation });

  return (
    <Tab.Navigator
      initialRouteName="Swipe"
      screenOptions={{ ...tabsOptions.all }}
      screenListeners={{
        tabPress: e => isBlockedByAd && e.preventDefault(),
      }}
    >
      <Tab.Screen name="Swipe" options={tabsOptions.swipe}>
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

      <Tab.Screen name="ReceivedLikes" options={tabsOptions.likes}>
        {props => (
          <ReceivedLikesScreen
            {...props}
            mainNavigation={navigation}
            mainRoute={route}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="History" options={tabsOptions.historic}>
        {props => (
          <SwipeHistoryScreen
            {...props}
            mainNavigation={navigation}
            mainRoute={route}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Profile" options={tabsOptions.profile}>
        {props => (
          <ProfileScreen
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
