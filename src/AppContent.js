import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from './screens/HomeScreen/HomeScreen';
import ProfileScreen from './screens/ProfileScreen/ProfileScreen';
import ChatScreen from './screens/ChatScreen/ChatScreen';

const Tab = createMaterialTopTabNavigator();

const tabOpt = {
  all: {
    tabBarActiveTintColor: 'tomato',
    tabBarInactiveTintColor: 'gray',
    tabBarShowLabel: false,
    tabBarIndicatorStyle: { backgroundColor: 'tomato' },
  },
  profile: {
    tabBarIcon: ({ color }) => (
      <Icon
        name="account"
        color={color}
        size={26}
      />
    ),
  },
  home: {
    tabBarIcon: ({ color }) => (
      <Icon
        name="cards"
        color={color}
        size={26}
      />
    ),
  },
  chat: {
    tabBarIcon: ({ color }) => (
      <Icon
        name="chat"
        color={color}
        size={26}
      />
    ),
  },
};

const AppContent = () => {
  const insets = useSafeAreaInsets();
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
        name="Home"
        component={HomeScreen}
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

export default AppContent;
