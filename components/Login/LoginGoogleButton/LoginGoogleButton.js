import React, { useEffect } from 'react';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { loginSignup } from 'store/appUserSlice';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import useBranchDeepLink from 'hooks/useBranchDeepLink';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';
import { makeRedirectUri } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const LoginGoogleButton = ({ setIsLoading, onLogin }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getAffiliateId } = useBranchDeepLink();

  const { androidClientId, iosClientId } =
    Constants.expoConfig.extra.googleCredentials;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
    redirectUri: makeRedirectUri({
      scheme: 'com.agape.app'
    })
  });

  useEffect(() => {
    const getUserData = async accessToken => {
      try {
        const resp = await fetch('https://www.googleapis.com/userinfo/v2/me', {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        const data = await resp.json();
        const affiliateId = await getAffiliateId();

        await dispatch(
          loginSignup({
            key: 'email',
            userData: { email: data.email, name: data.name, affiliateId }
          })
        );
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
  }, [response, dispatch, setIsLoading, getAffiliateId]);

  return (
    <Button
      variant="primary"
      block
      label={t('LoginScreen.googleButton')}
      disabled={!request}
      onPress={() => promptAsync()}
      className="mb-4"
    />
  );
};

export default LoginGoogleButton;
