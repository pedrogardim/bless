import React, { useEffect, useState } from 'react';
import { View, Image, Platform } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '@store/appUserSlice';

import { useTranslation } from 'react-i18next';
import { useIsFocused } from '@react-navigation/native';
import { openURL } from 'expo-linking';
import Constants from 'expo-constants';
import Purchases from 'react-native-purchases';
import { Spinner } from '@ui/components';

import LoginGoogleButton from './LoginGoogleButton';
// import LoginFacebookButton from './LoginFacebookButton';

import blessLogo from '@assets/images/bless-logo-color.png';

import styles from './styles';

const { iosRevCatKey, androidRevCatKey } =
  Constants.expoConfig.extra.revenuecatCredentials;

const LoginScreen = ({ navigation }) => {
  const [isLoading, setIsloading] = useState(false);
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const dispatch = useDispatch();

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
    const purchaseLogin = async userId => {
      setIsloading(true);
      try {
        Purchases.setDebugLogsEnabled(true);

        console.log('>>>> Login configure', appUser.name, appUser._id);

        if (Platform.OS === 'android') {
          await Purchases.configure({
            apiKey: androidRevCatKey,
            appUserID: appUser._id,
          });
        } else {
          await Purchases.configure({
            apiKey: iosRevCatKey,
            appUserID: appUser._id,
          });
        }

        const customerInfo = await Purchases.getCustomerInfo();

        console.log('>>>> customer Info', customerInfo);
        console.log(
          '>>>> entitlements.active.gold',
          !!customerInfo.entitlements.active.gold,
        );
        console.log('>>>> user.plan', appUser.name, appUser.plan);
        console.log(
          '>>>> entitlements.active',
          customerInfo.entitlements.active,
        );

        const targetPlan = !!customerInfo.entitlements.active.gold
          ? 'gold'
          : 'free';

        console.log(
          '>>> typeof active',
          typeof customerInfo.entitlements.active.gold !== 'undefined',
        );

        if (appUser.plan !== targetPlan) {
          appUser.plan = targetPlan;
          appUser.planExpirationDate =
            customerInfo.entitlements.active.gold?.expirationDate;
          console.log(
            '>>>> Login - Updating user plan',
            appUser.name,
            targetPlan,
          );

          await dispatch(updateUser(appUser._id, appUser));
        }
      } catch (error) {
        console.log(error);
      }
      setIsloading(false);
      navigation.navigate('Home');
    };

    if (!appStatus.welcomeCompleted) {
      navigation.navigate('Welcome');
      return;
    }
    if (appUser?._id && !isUserComplete && isFocused) {
      navigation.navigate('Onboarding');
      return;
    }
    if (appUser?._id && !appStatus.tokenExpired && isFocused) {
      purchaseLogin();
      return;
    }
  }, [appUser, appStatus, navigation, isUserComplete, isFocused, dispatch]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <View style={{ ...styles.container }}>
      <Image source={blessLogo} style={styles.logo} resizeMode="contain" />
      {/* <Text variant="bodyMedium" style={styles.title}>
        {t('LoginScreen.title')}
      </Text> */}
      <LoginGoogleButton setIsLoading={setIsloading} />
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
      </View>
    </View>
  );
};

export default LoginScreen;
