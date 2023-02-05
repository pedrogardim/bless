import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useTheme } from 'react-native-paper';
import { updateUser } from '../../store/appUserSlice';

import OnboardingStep from './OnboardingStep';

const Stack = createNativeStackNavigator();

const OnboardingStack = ({ navigation }) => {
  const { colors } = useTheme();

  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const [modifiedUser, setModifiedUser] = useState(
    JSON.parse(JSON.stringify(appUser)),
  );

  const updateUserProfile = (key, value) => {
    setModifiedUser(prev => {
      const newUser = { ...prev };
      if (key === 'name') {
        newUser.name = value;
      } else {
        newUser.profile[key] = value;
      }
      return newUser;
    });
  };

  const onboardingSteps = [
    'rules',
    'name',
    'birthday',
    'gender',
    'place',
    'images',
    'faithDescription',
    'permissions',
  ];

  const onOnboardingDone = () => {
    dispatch(updateUser(appUser._id, modifiedUser));
    navigation.navigate('Home');
  };

  const toNextScreen = ({ index, stepsNavigation }) => {
    onboardingSteps.length === index + 1
      ? onOnboardingDone()
      : stepsNavigation.navigate(onboardingSteps[index + 1]);
  };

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
          }}>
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
