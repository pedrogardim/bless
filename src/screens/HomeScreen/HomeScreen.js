import React, { useEffect, useState } from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import SwipeScreen from './SwipeScreen/SwipeScreen';
import ProfileScreen from './ProfileScreen/ProfileScreen';
import ChatListScreen from './ChatScreen/ChatListScreen/ChatListScreen';

import { useTabsConfig } from './useTabsConfig';
import useAppInit from '../../hooks/useAppInit';

const Tab = createMaterialTopTabNavigator();

const HomeScreen = ({ navigation, route }) => {
  const { appUser } = useSelector(state => state.appUser);

  const insets = useSafeAreaInsets();
  const tabsOptions = useTabsConfig();
  const [isChecking, SetIsChecking] = useState(true);
  useAppInit({ navigation });

  useEffect(() => {
    console.log('>>>>>>> starting to check');
    console.log('>>>>>>> appUser._id', appUser._id);
    if (!appUser._id) {
      console.log('>>>>>>> navigate Login');
      navigation.navigate('Login');
      return;
    }
    SetIsChecking(false);
  }, [appUser, navigation]);

  return (
    <>
      {isChecking ? null : (
        <Tab.Navigator
          initialRouteName="Swipe"
          screenOptions={tabsOptions.all}
          style={{ marginTop: insets.top }}
        >
          <Tab.Screen name="Profile" options={tabsOptions.profile}>
            {props => <ProfileScreen {...props} mainNavigation={navigation} />}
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
            {props => <ChatListScreen {...props} mainNavigation={navigation} />}
          </Tab.Screen>
        </Tab.Navigator>
      )}
    </>
  );
};

export default HomeScreen;
