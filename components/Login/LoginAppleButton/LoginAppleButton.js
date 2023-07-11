import React from 'react';
import { Button } from 'uikit';
import * as AppleAuthentication from 'expo-apple-authentication';
import { Buffer } from 'buffer';
import { useDispatch } from 'react-redux';
import { loginSignup } from '@store/appUserSlice';
import { useTranslation } from 'react-i18next';
import useBranchDeepLink from '@hooks/useBranchDeepLink';

const LoginAppleButton = ({ setIsLoading }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { getAffiliateId } = useBranchDeepLink();

  const onAppleLoginSubmit = async () => {
    setIsLoading(true);
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const parts = credential?.identityToken
        .split('.')
        .map(part =>
          Buffer.from(
            part.replace(/-/g, '+').replace(/_/g, '/'),
            'base64',
          ).toString(),
        );

      const payload = JSON.parse(parts[1]);
      const affiliateId = await getAffiliateId();

      dispatch(
        loginSignup({
          key: 'email',
          userData: {
            email: credential?.email || payload.email,
            name: `${credential?.fullName.givenName || ''} ${
              credential?.fullName.familyName || ''
            }`,
            affiliateId,
          },
        }),
      );
      setIsLoading(false);
    } catch (e) {
      setIsLoading(false);
      if (e.code === 'ERR_REQUEST_CANCELED') {
        console.log('login canceled');
      } else {
        console.log(e);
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
