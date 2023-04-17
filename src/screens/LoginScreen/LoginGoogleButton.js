import React, { useEffect } from 'react';
import Constants from 'expo-constants';
import { Button } from 'react-native-paper';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useDispatch } from 'react-redux';
import { loginSignup } from '@store/appUserSlice';
import { useTranslation } from 'react-i18next';
import useBranchDeepLink from '@hooks/useBranchDeepLink';

import styles from './styles';

WebBrowser.maybeCompleteAuthSession();

const LoginGoogleButton = ({ setIsLoading }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getAffiliateId } = useBranchDeepLink();

  const { androidClientId, iosClientId } =
    Constants.expoConfig.extra.googleCredentials;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
  });

  useEffect(() => {
    const getUserData = async accessToken => {
      try {
        const resp = await fetch('https://www.googleapis.com/userinfo/v2/me', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const data = await resp.json();
        const affiliateId = await getAffiliateId();

        dispatch(
          loginSignup({
            key: 'email',
            userData: { email: data.email, name: data.name, affiliateId },
          }),
        );
      } catch (error) {
        setIsLoading(false);
        console.log(error);
      }
    };

    if (response?.type === 'success') {
      setIsLoading(true);
      getUserData(response.authentication.accessToken);
    }
  }, [response, dispatch, setIsLoading, getAffiliateId]);

  return (
    <Button
      mode="outlined"
      icon="google"
      textColor="black"
      style={{ ...styles.button }}
      contentStyle={styles.buttonContent}
      disabled={!request}
      onPress={() => promptAsync()}
    >
      {t('LoginScreen.googleButton')}
    </Button>
  );
};

export default LoginGoogleButton;
