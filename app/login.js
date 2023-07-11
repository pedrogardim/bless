import React, { useEffect } from 'react';
import { View, Platform } from 'react-native';
import Constants from 'expo-constants';

import { useTranslation } from 'react-i18next';
import { openURL } from 'expo-linking';
import { Container, Logo, TextLink, Spinner } from 'uikit';
import { LoginGoogleButton, LoginAppleButton } from 'components';

import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import useSubscription from '@hooks/useSubscription';
import { useIsFocused } from '@react-navigation/native';

const LoginScreen = () => {
  const { t } = useTranslation();
  const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const { isLoading, setIsLoading, purchaseLogin } = useSubscription();

  const isFocused = useIsFocused();

  const isUserComplete = !!(
    appUser.name &&
    appUser.profile.birthday &&
    appUser.profile.gender &&
    appUser.profile.images &&
    appUser.profile.images[0] &&
    !isNaN(appUser.preferences.distance)
  );

  useEffect(() => {
    console.log('>>> Index | appStatus', appStatus);
    console.log('>>> Index | appUser', appUser);

    setTimeout(() => {
      // router.replace('/login');
      // return;

      if (!appStatus.onboardingCompleted) {
        router.replace('/onboarding');
        return;
      }
      if (appUser?._id && !isUserComplete && isFocused) {
        purchaseLogin();
        router.replace('/profiling');
        return;
      }
      if (appUser?._id && !appStatus.tokenExpired && isFocused) {
        purchaseLogin();
        router.replace('/main/discover');
        return;
      }
    }, 200);
  }, [appUser, appStatus, isUserComplete, isFocused, purchaseLogin, router]);

  if (isLoading) {
    return (
      <Container>
        <Spinner showBackground={false} />
      </Container>
    );
  }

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
        <LoginGoogleButton setIsLoading={setIsLoading} />
        {Platform.OS === 'ios' && (
          <LoginAppleButton setIsLoading={setIsLoading} />
        )}
        {/* <LoginFacebookButton /> */}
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
