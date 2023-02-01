import React, { useEffect } from 'react';
import { Button } from 'react-native-paper';

import * as Google from 'expo-auth-session/providers/google';

import { useDispatch } from 'react-redux';
<<<<<<< HEAD
import { loginSignup } from '@store/appUserSlice';
=======
import { loginSignup } from '../../store/appUserSlice';
>>>>>>> 820c13e (in progress)

import { useTranslation } from 'react-i18next';

import config from '../../config';

import styles from './styles';

const LoginGoogleButton = ({ navigation }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { androidClientId, iosClientId, expoClientId } = config.expo;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
    expoClientId,
  });

  useEffect(() => {
    const getUserData = async auth => {
      let userInfoResponse = await fetch(
        'https://www.googleapis.com/userinfo/v2/me',
        { headers: { Authorization: `Bearer ${auth.accessToken}` } },
      );

      userInfoResponse.json().then(data => {
<<<<<<< HEAD
        console.log(data);
=======
>>>>>>> 820c13e (in progress)
        dispatch(
          loginSignup({
            key: 'email',
            userData: { email: data.email, name: data.name },
          }),
        );
      });
    };

    if (response?.authentication) {
      getUserData(response.authentication);
    }
  }, [response, dispatch]);

  return (
    <Button
      mode="outlined"
      icon="google"
      textColor="gray"
      style={{ ...styles.button }}
      contentStyle={styles.buttonContent}
      onPress={() => promptAsync()}>
      {t('LoginScreen.googleButton')}
    </Button>
  );
};

export default LoginGoogleButton;
