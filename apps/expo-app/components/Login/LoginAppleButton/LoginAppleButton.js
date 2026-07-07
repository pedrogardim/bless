import React from 'react';
import { Buffer } from 'buffer';
import { useDispatch } from 'react-redux';
import * as AppleAuthentication from 'expo-apple-authentication';
import useBranchDeepLink from 'hooks/useBranchDeepLink';
import { useTranslation } from 'react-i18next';
import { Button } from 'uikit';
import { useLoginSignup } from 'modules/auth/useLoginSignup';

const LoginAppleButton = ({ setIsLoading, onLogin, variant = 'primary' }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getReferrerId } = useBranchDeepLink();
  const loginSignup = useLoginSignup();

  const onAppleLoginSubmit = async () => {
    setIsLoading(true);
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL
        ]
      });

      const parts = credential?.identityToken
        .split('.')
        .map(part =>
          Buffer.from(
            part.replace(/-/g, '+').replace(/_/g, '/'),
            'base64'
          ).toString()
        );

      const payload = JSON.parse(parts[1]);
      const referrerId = await getReferrerId();

      await loginSignup({
        key: 'email',
        userData: {
          email: credential?.email || payload.email,
          profile: {
            firstName: credential?.fullName.givenName || '',
            lastName: credential?.fullName.familyName || ''
          },
          referrerId
        }
      });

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
      variant={variant}
      block
      label={t('LoginScreen.appleButton')}
      onPress={() => onAppleLoginSubmit()}
      className="mb-4"
    />
  );
};

export default LoginAppleButton;
