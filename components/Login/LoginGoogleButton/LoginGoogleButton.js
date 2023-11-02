import React, { useEffect } from 'react';
import Constants from 'expo-constants';
import { useDispatch } from 'react-redux';
import { loginSignup } from 'store/appUserSlice';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import useBranchDeepLink from 'hooks/useBranchDeepLink';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';
import { makeRedirectUri } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const LoginGoogleButton = ({ setIsLoading, onLogin, variant = 'primary' }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getReferrerId } = useBranchDeepLink();

  const { androidClientId, iosClientId } =
    Constants.expoConfig.extra.googleCredentials;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
    redirectUri: makeRedirectUri({
      scheme: 'com.agapeapp.app'
    })
  });

  // useEffect(() => {
  //   const getReferrerId = async () => {
  //     try {
  //       const referrerId = await getReferrerId();
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };

  //   getReferrerId();
  // }, [getReferrerId]);

  useEffect(() => {
    const getUserData = async accessToken => {
      setIsLoading(true);

      try {
        const resp = await fetch('https://www.googleapis.com/userinfo/v2/me', {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        const data = await resp.json();

        console.log('data', data);

        const referrerId = await getReferrerId();

        console.log('referrerId', referrerId);

        await dispatch(
          loginSignup({
            key: 'email',
            userData: {
              email: data.email,
              profile: {
                firstName: data.given_name,
                lastName: data.family_name
              },
              referrerId
            }
          })
        );
        setIsLoading(false);
        onLogin('Google');
        return;
      } catch (error) {
        setIsLoading(false);
        console.log(error);
      }
    };

    if (response?.type === 'success') {
      setIsLoading(true);
      getUserData(response.authentication.accessToken);
      setIsLoading(false);
    }
  }, [response, dispatch, setIsLoading, getReferrerId]);

  return (
    <Button
      variant={variant}
      block
      label={t('LoginScreen.googleButton')}
      disabled={!request}
      onPress={() => promptAsync()}
      className="mb-4"
    />
  );
};

export default LoginGoogleButton;
