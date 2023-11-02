import React from 'react';
import { Buffer } from 'buffer';
import { useDispatch } from 'react-redux';
import { loginSignup } from 'store/appUserSlice';
import * as AppleAuthentication from 'expo-apple-authentication';
import useBranchDeepLink from 'hooks/useBranchDeepLink';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';

const LoginAppleButton = ({ setIsLoading, onLogin }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getReferrerId } = useBranchDeepLink();

  const onAppleLoginSubmit = async () => {
    setIsLoading(true);
    try {
      const credential2 = await AppleAuthentication.signOutAsync();

      console.log('>>>> Credential2', credential2);

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL
        ]
      });

      console.log('>>>> Credential', credential);

      const parts = credential?.identityToken
        .split('.')
        .map(part =>
          Buffer.from(
            part.replace(/-/g, '+').replace(/_/g, '/'),
            'base64'
          ).toString()
        );

      console.log('>>>> parts', parts);

      const payload = JSON.parse(parts[1]);
      const referrerId = await getReferrerId();

      await dispatch(
        loginSignup({
          key: 'email',
          userData: {
            email: credential?.email || payload.email,
            profile: {
              firstName: credential?.fullName.givenName || '',
              lastName: credential?.fullName.familyName || ''
            },
            referrerId
          }
        })
      );
      setIsLoading(false);
      onLogin('Apple');
    } catch (error) {
      setIsLoading(false);
      if (error.code === 'ERR_REQUEST_CANCELED') {
        console.log('login canceled');
      } else {
        console.log(error);
      }
    }
  };

  return (
    <Button
      variant="secondary"
      block
      label={t('LoginScreen.appleButton')}
      onPress={() => onAppleLoginSubmit()}
      className="mb-4"
    />
  );
};

export default LoginAppleButton;
