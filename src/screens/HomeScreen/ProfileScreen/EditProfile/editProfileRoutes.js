import { HeaderBackButton } from '@react-navigation/elements';

import EditProfileScreen from './EditProfileScreen/EditProfileScreen';
import BasicInfoScreen from './BasicInfoScreen/BasicInfoScreen';
import InterestsScreen from './InterestsScreen/InterestsScreen';
import MoreAboutMeScreen from './MoreAboutMeScreen/MoreAboutMeScreen';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

const getEditProfileRoutes = navigation => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const routes = [
    {
      name: 'MainProfile',
      component: EditProfileScreen,
      options: {
        title: t('profile.myProfile'),
        headerLeft: props => (
          <HeaderBackButton
            {...props}
            style={{ marginLeft: -16 }}
            labelVisible={true}
            label={t('navigation.back')}
            onPress={() => navigation.goBack()}
          />
        ),
      },
    },
    {
      name: 'BasicInfo',
      component: BasicInfoScreen,
      options: {
        title: t('profile.basicInfo'),
      },
    },
    {
      name: 'Interests',
      component: InterestsScreen,
      options: {
        title: t('profile.fields.myInterests'),
      },
    },
    {
      name: 'MoreAboutMe',
      component: MoreAboutMeScreen,
      options: {
        title: t('profile.fields.moreAboutMe'),
      },
    },
  ];

  const screenOptions = {
    headerTintColor: colors.primary,
    headerBackTitle: t('navigation.back'),
    headerTitleStyle: {
      color: 'dimGray',
    },
  };

  return { routes, screenOptions };
};

export default getEditProfileRoutes;
