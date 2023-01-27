import HomeScreen from './screens/HomeScreen/HomeScreen';
import WelcomeScreen from './screens/WelcomeScreen/WelcomeScreen';
import AuthScreen from './screens/AuthScreen/AuthScreen';
import ProfileDetailsScreen from './screens/ProfileDetailsScreen/ProfileDetailsScreen';
import SettingsScreen from './screens/SettingsScreen/SettingsScreen';
import ChatScreen from './screens/ChatScreen/ChatScreen';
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
      name: 'Auth',
      component: AuthScreen,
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
    { name: 'Chat', component: ChatScreen },
  ];
};

export default getRoutes;
