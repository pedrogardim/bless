import React, { useEffect } from 'react';
import Constants from 'expo-constants';
import { Button } from 'react-native-paper';
import * as Facebook from 'expo-auth-session/providers/facebook';
import { ResponseType } from 'expo-auth-session';
import { useDispatch } from 'react-redux';
import { loginSignup } from '@store/appUserSlice';
import { useTranslation } from 'react-i18next';
import useBranchDeepLink from '@hooks/useBranchDeepLink';

import styles from './styles';

const LoginFacebookButton = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getAffiliateId } = useBranchDeepLink();

  const { appId, clientSecret, redirectURI } =
    Constants.expoConfig.extra.facebookCredentials;

  const [request, response, promptAsync] = Facebook.useAuthRequest({
    clientId: appId,
    responseType: ResponseType.Code,
  });

  useEffect(() => {
    //if (response?.type !== 'success'){}
    const getUserData = async code => {
      const link =
        'https://graph.facebook.com/v16.0/oauth/access_token' +
        `?client_id=${appId}` +
        `&redirect_uri=${redirectURI}` +
        `&client_secret=${clientSecret}` +
        '&grant_type=authorization_code' +
        `&code_verifier=${request?.codeVerifier}` +
        `&code=${code}`;

      const accessTokenRequest = await fetch(link);
      const { access_token } = await accessTokenRequest.json();

      const userInfoResponse = await fetch(
        `https://graph.facebook.com/me?fields=name,email&access_token=${access_token}`,
      );

      const data = await userInfoResponse.json();
      const affiliateId = await getAffiliateId();

      dispatch(
        loginSignup({
          key: 'email',
          userData: { email: data.email, name: data.name, affiliateId },
        }),
      );
    };

    if (response?.params?.code) {
      getUserData(response?.params?.code);
    }
  }, [
    response,
    request?.codeVerifier,
    dispatch,
    appId,
    redirectURI,
    clientSecret,
    getAffiliateId,
  ]);

  return (
    <Button
      mode="contained"
      icon="facebook"
      buttonColor="#3b5998"
      textColor="white"
      style={styles.button}
      contentStyle={styles.buttonContent}
      onPress={() => promptAsync()}
    >
      {t('LoginScreen.facebookButton')}
    </Button>
  );
};

export default LoginFacebookButton;
