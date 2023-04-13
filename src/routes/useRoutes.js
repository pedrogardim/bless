import HomeScreen from '../screens/HomeScreen/HomeScreen';
import WelcomeScreen from '../screens/WelcomeScreen/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen/LoginScreen';
import EditProfileStack from '../screens/HomeScreen/ProfileScreen/EditProfile/EditProfileStack';
import SettingsScreen from '../screens/HomeScreen/ProfileScreen/SettingsScreen/SettingsScreen';
import ChatScreen from '../screens/HomeScreen/ChatScreen/ChatScreen/ChatScreen';
// import VideoChatScreen from '../screens/HomeScreen/ChatScreen/VideoChatScreen/VideoChatScreen';
import OnboardingStack from '../screens/OnboardingStack/OnboardingStack';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

const useRoutes = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const screenOptions = {
    headerTintColor: colors.primary,
    headerBackTitle: t('navigation.back'),
    headerTitleStyle: {
      color: colors.onBackground,
    },
  };

  const routes = [
    {
      name: 'Welcome',
      component: WelcomeScreen,
      options: { headerShown: false, gestureEnabled: false },
    },
    {
      name: 'Login',
      component: LoginScreen,
      options: { headerShown: false, gestureEnabled: false },
    },
    {
      name: 'Onboarding',
      component: OnboardingStack,
      options: { headerShown: false, gestureEnabled: false },
    },
    {
      name: 'Home',
      component: HomeScreen,
      options: { headerShown: false, gestureEnabled: false },
    },
    {
      name: 'EditProfile',
      component: EditProfileStack,
      options: { title: t('profile.myProfile'), headerShown: false },
    },
    {
      name: 'Settings',
      component: SettingsScreen,
      options: { title: t('settings.preferences') },
    },
    { name: 'Chat', component: ChatScreen },
    {
      name: 'affiliate',
      component: LoginScreen,
      options: { headerShown: false, gestureEnabled: false },
    },
    // {
    //   name: 'VideoChat',
    //   component: VideoChatScreen,
    //   options: { headerShown: false },
    // },
  ];

  return { screenOptions, routes };
};

export default useRoutes;
