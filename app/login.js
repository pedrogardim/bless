import React, { useState } from 'react';
import { View, Platform } from 'react-native';
import { useRouter, usePathname, useLocalSearchParams } from 'expo-router';
import Constants from 'expo-constants';
import { openURL } from 'expo-linking';
import { useTranslation } from 'react-i18next';
import {
  LoginGoogleButton,
  LoginAppleButton,
  LoadingIndicator
} from 'components';
import { Container, Logo, TextLink } from 'uikit';
import { logEvent } from 'utils/analyticsUtils';

const LoginScreen = () => {
  const router = useRouter();

  // const params = useLocalSearchParams();
  // const path = usePathname();
  // console.log('params >>>', params);
  // console.log('path >>>', path);

  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

  const onLoginHandler = method => {
    router.replace('/');
    logEvent('login', { method });
  };

  if (isLoading) return <LoadingIndicator showBackground={false} />;

  return (
    <Container className="justify-between items-center">
      <View className="h-[10%]" />
      <View className="flex items-center w-full">
        <Logo
          variant="primary"
          label={true}
          width={76}
          height={115}
          className="mb-16"
        />
        <LoginGoogleButton
          setIsLoading={setIsLoading}
          onLogin={onLoginHandler}
        />
        {Platform.OS === 'ios' && (
          <LoginAppleButton
            setIsLoading={setIsLoading}
            onLogin={onLoginHandler}
          />
        )}
      </View>
      <View className="flex flex-row justify-between mb-6 w-full">
        <TextLink
          onPress={() => openURL(termsUrl)}
          label={t('legal.termsAndConditions')}
          className=" text-gray-3"
        />
        <TextLink
          onPress={() => openURL(privacyUrl)}
          align="center"
          label={t('legal.privacy')}
          className="text-gray-3"
        />
      </View>
    </Container>
  );
};

export default LoginScreen;
