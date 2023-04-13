import React, { useEffect } from 'react';
import { View, Image, Platform, Alert } from 'react-native';

import { Text } from 'react-native-paper';
import { useSelector } from 'react-redux';
import useSubscription from '@hooks/useSubscription';
import { useTranslation } from 'react-i18next';
import { useIsFocused } from '@react-navigation/native';
import { openURL } from 'expo-linking';
import Constants from 'expo-constants';
import { Spinner } from '@components';

import LoginGoogleButton from './LoginGoogleButton';
import LoginAppleButton from './LoginAppleButton';
// import LoginFacebookButton from './LoginFacebookButton';

import blessLogo from '@assets/images/bless-logo-color.png';

import styles from './styles';

const LoginScreen = ({ navigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const { isLoading, setIsLoading, purchaseLogin } = useSubscription();

  const { t } = useTranslation();
  const isFocused = useIsFocused();

  const { termsUrl, privacyUrl } = Constants.expoConfig.extra;

  const isUserComplete = !!(
    appUser.name &&
    appUser.profile.birthday &&
    appUser.profile.gender &&
    appUser.profile.place &&
    appUser.profile.faithDescription &&
    appUser.profile.images &&
    appUser.profile.images[0] &&
    !isNaN(appUser.preferences.distance)
  );
  useEffect(() => {
    console.log('>>> Login | appStatus', appStatus);

    if (!appStatus.welcomeCompleted) {
      navigation.navigate('Welcome');
      return;
    }
    if (appUser?._id && !isUserComplete && isFocused) {
      purchaseLogin();
      navigation.navigate('Onboarding');
      return;
    }
    if (appUser?._id && !appStatus.tokenExpired && isFocused) {
      purchaseLogin();
      navigation.navigate('Home');
      return;
    }
  }, [
    appUser,
    appStatus,
    navigation,
    isUserComplete,
    isFocused,
    purchaseLogin,
  ]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <View style={styles.container}>
      <Image source={blessLogo} style={styles.logo} resizeMode="contain" />
      {Platform.OS === 'ios' && (
        <Text variant="bodyMedium" style={styles.title}>
          {t('LoginScreen.title')}
        </Text>
      )}
      <LoginGoogleButton setIsLoading={setIsLoading} />
      {Platform.OS === 'ios' && (
        <LoginAppleButton setIsLoading={setIsLoading} />
      )}
      {/* <LoginFacebookButton /> */}
      <View style={styles.noteView}>
        <Text style={styles.noteText}>
          {t('LoginScreen.agreeText')}
          <Text
            style={[styles.noteText, styles.link]}
            onPress={() => openURL(termsUrl)}
          >
            {t('legal.termsAndConditions')}
          </Text>
          {' & '}
          <Text
            style={[styles.noteText, styles.link]}
            onPress={() => openURL(privacyUrl)}
          >
            {t('legal.privacy')}
          </Text>
        </Text>
        {appStatus.affiliateId && (
          <Text style={[styles.affText]}>Ref {appStatus.affiliateId}</Text>
        )}
      </View>
    </View>
  );
};

export default LoginScreen;
