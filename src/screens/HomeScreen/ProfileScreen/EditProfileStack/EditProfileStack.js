import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HeaderBackButton } from '@react-navigation/elements';

import BasicInfoScreen from './BasicInfoScreen/BasicInfoScreen';
import EditProfileScreen from './EditProfileScreen/EditProfileScreen';

import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator();

const EditProfileStack = ({ navigation }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const screenOptions = {
    headerTintColor: colors.primary,
    headerBackTitle: t('navigation.back'),
    headerTitleStyle: {
      color: 'dimGray',
    },
  };

  return (
    <Stack.Navigator
      initialRouteName="MainProfile"
      screenOptions={screenOptions}>
      <Stack.Screen
        name="MainProfile"
        options={{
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
        }}>
        {props => <EditProfileScreen {...props} mainNavigation={navigation} />}
      </Stack.Screen>
      <Stack.Screen
        name="BasicInfo"
        options={{
          title: t('profile.basicInfo'),
        }}>
        {props => <BasicInfoScreen {...props} mainNavigation={navigation} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default EditProfileStack;
