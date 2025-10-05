import React from 'react';
import Constants from 'expo-constants';
import { useAuth } from 'src/hooks/useAuth';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import useBranchDeepLink from 'hooks/useBranchDeepLink';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';
import { makeRedirectUri } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

WebBrowser.maybeCompleteAuthSession();

const LoginGoogleButton = ({ setIsLoading, onLogin, variant = 'primary' }) => {
  const { t } = useTranslation();
  const { getReferrerId } = useBranchDeepLink();
  const { loginWithGoogle, isLoading } = useAuth();

  const { androidClientId, iosClientId } =
    Constants.expoConfig.extra.googleCredentials;

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId,
    iosClientId,
    redirectUri: makeRedirectUri({
      scheme: 'io.lightstand.bless'
    })
  });

  const handleLogin = async () => {
    try {
      const referrerId = await getReferrerId();
      await loginWithGoogle(referrerId);
      onLogin('Google');
    } catch (error) {
      console.error('Error during Google authentication:', error);
    }
  };

  return (
    <Button
      variant={variant}
      block
      label={t('LoginScreen.googleButton')}
      disabled={!request || isLoading}
      onPress={handleLogin}
      className="mb-4"
      loading={isLoading}
    />
  );
};

export default LoginGoogleButton;
