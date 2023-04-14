import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Alert } from 'react-native';
import { useTheme } from 'react-native-paper';
import { HeaderBackButton } from '@react-navigation/elements';

import { useTranslation } from 'react-i18next';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { setUser, updateUser } from '@store/appUserSlice';

import OnboardingStep from './OnboardingStep';
import { birthdayToYearAge } from '@utils';

const Stack = createNativeStackNavigator();

const onboardingSteps = [
  'rules',
  'terms',
  'name',
  'birthday',
  'gender',
  'place',
  'images',
  'faithDescription',
  'location',
  'notifications',
  'startUsing',
];

const OnboardingStack = ({ navigation }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const [modifiedUser, setModifiedUser] = useState(
    JSON.parse(JSON.stringify(appUser)),
  );

  const updateUserProfile = (key, value) => {
    setModifiedUser(prev => {
      const newUser = { ...prev };
      if (key === 'name' || key === 'location' || key === 'expoPushTokens') {
        newUser[key] = value;
      } else {
        newUser.profile[key] = value;
      }
      return newUser;
    });
  };

  const onOnboardingDone = async () => {
    const userAge = birthdayToYearAge(modifiedUser.profile.birthday);
    const userPreferences = {
      showMe: true,
      showMen: modifiedUser.profile.gender === 'female',
      showWomen: modifiedUser.profile.gender === 'male',
      distance: 99999,
      ageRange: [userAge - 5 < 18 ? 18 : userAge - 5, userAge + 5],
    };

    const userData = {
      ...modifiedUser,
      preferences: userPreferences,
      plan: 'free',
    };

    await dispatch(updateUser(appUser._id, userData));
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const toNextScreen = ({ index, stepsNavigation }) => {
    onboardingSteps.length === index + 1
      ? onOnboardingDone()
      : stepsNavigation.navigate(onboardingSteps[index + 1]);
  };

  const handleFirstScreenBack = () => {
    Alert.alert(
      t('onboarding.backDialog.title'),
      t('onboarding.backDialog.text'),
      [
        { text: t('ui.cancel') },
        {
          text: t('auth.logout'),
          onPress: () => {
            dispatch(setUser({}));
            navigation.navigate('Login');
          },
        },
      ],
    );
  };

  const renderFirstScreenBackButton = props => (
    <HeaderBackButton
      {...props}
      style={{ marginLeft: -16 }}
      label={t('navigation.back')}
      onPress={handleFirstScreenBack}
    />
  );

  return (
    <Stack.Navigator initialRouteName="conditions">
      {onboardingSteps.map((screen, index) => (
        <Stack.Screen
          name={screen}
          key={screen}
          options={{
            title: null,
            headerBackTitleVisible: false,
            headerTintColor: colors.primary,
            headerTransparent: true,
            ...(index === 0 && { headerLeft: renderFirstScreenBackButton }),
          }}
        >
          {props => (
            <OnboardingStep
              {...props}
              screen={screen}
              index={index}
              toNextScreen={toNextScreen}
              user={modifiedUser}
              updateUserProfile={updateUserProfile}
            />
          )}
        </Stack.Screen>
      ))}
    </Stack.Navigator>
  );
};

export default OnboardingStack;
