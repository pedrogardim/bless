import React, { useEffect, useState } from 'react';
import { View, Image, Platform } from 'react-native';

import { Button, Text } from 'react-native-paper';

import * as Google from 'expo-auth-session/providers/google';

import { useSelector, useDispatch } from 'react-redux';
import { loginSignup } from '../../store/appUserSlice';

import { useTranslation } from 'react-i18next';

import config from '../../config';

import styles from './styles';

const LoginScreen = ({ navigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { androidClientId, iosClientId, expoClientId } = config.expo;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
    expoClientId,
  });

  useEffect(() => {
    if (response?.authentication) getUserData(response.authentication);
  }, [response]);

  const getUserData = async auth => {
    let userInfoResponse = await fetch(
      'https://www.googleapis.com/userinfo/v2/me',
      { headers: { Authorization: `Bearer ${auth.accessToken}` } },
    );

    userInfoResponse.json().then(data => {
      dispatch(
        loginSignup({
          key: 'email',
          userData: { email: data.email, name: data.name },
        }),
      );
    });
  };

  useEffect(() => {
    if (!appStatus.welcomeCompleted) navigation.navigate('Welcome');
    else if (appUser?._id) navigation.navigate('Home');
  }, []);

  useEffect(() => {
    if (appUser?._id) navigation.navigate('Home');
  }, [appUser]);

  const handleSkip = () => navigation.navigate('Onboarding');

  return (
    <View style={{ ...styles.container }}>
      <Button
        mode="outlined"
        icon="google"
        textColor="gray"
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() => promptAsync()}>
        {t('LoginScreen.googleButton')}
      </Button>

      {/* <Button
        mode="contained"
        icon="facebook"
        style={{ ...styles.button, backgroundColor: '#3b5998' }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}>
        {t('LoginScreen.facebookButton')}
      </Button>
      <Button
        mode="contained"
        icon="email"
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() => navigation.navigate('EmailLogin')}>
        {t('LoginScreen.emailButton')}
      </Button> */}
    </View>
  );
};

export default LoginScreen;
