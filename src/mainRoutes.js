import HomeScreen from './screens/HomeScreen/HomeScreen';
import WelcomeScreen from './screens/WelcomeScreen/WelcomeScreen';
import LoginScreen from './screens/LoginScreen/LoginScreen';
import ProfileDetailsScreen from './screens/ProfileDetailsScreen/ProfileDetailsScreen';
import SettingsScreen from './screens/SettingsScreen/SettingsScreen';
import ChatListScreen from './screens/HomeScreen/ChatScreen/ChatListScreen';
import OnboardingScreen from './screens/OnboardingScreen/OnboardingScreen';

import { useTranslation } from 'react-i18next';

const getRoutes = () => {
  const { t } = useTranslation();
  return [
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
      component: OnboardingScreen,
      options: { headerShown: false, gestureEnabled: false },
    },
    {
      name: 'Home',
      component: HomeScreen,
      options: { headerShown: false, gestureEnabled: false },
    },
    {
      name: 'ProfileDetails',
      component: ProfileDetailsScreen,
      options: { title: t('profile.myProfile') },
    },
    {
      name: 'Settings',
      component: SettingsScreen,
      options: { title: t('settings.settings') },
    },
    { name: 'Chat', component: ChatListScreen },
  ];
};

export default getRoutes;
