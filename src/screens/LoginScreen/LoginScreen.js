import React, { useState, useEffect } from 'react';
import Constants from 'expo-constants';

import { View, Image, Platform } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useIsFocused } from '@react-navigation/native';
import Constants from 'expo-constants';
import { openURL } from 'expo-linking';

import Purchases from 'react-native-purchases';

import LoginGoogleButton from './LoginGoogleButton';
// import LoginFacebookButton from './LoginFacebookButton';

import blessLogo from '../../../assets/images/bless-logo-color.png';

import styles from './styles';

const { iosRevCatKey, androidRevCatKey } =
  Constants.expoConfig.extra.revenuecatCredentials;

console.log(iosRevCatKey);

const LoginScreen = ({ navigation }) => {
  const [currentOffering, setCurrentOffering] = useState(null);

  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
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

  // useEffect(() => {
  //   const fetchData = async () => {
  //     Purchases.setLogLevel(true);
  //     if (Platform.OS === 'android') {
  //       await Purchases.configure({ apiKey: androidRevCatKey });
  //     } else {
  //       await Purchases.configure({ apiKey: iosRevCatKey });
  //     }

  //     const offerings = await Purchases.getOfferings();
  //     setCurrentOffering(offerings.current);
  //   };

  //   fetchData().catch(console.log);
  // }, []);

  useEffect(() => {
    // console.log('>>>>> appUser', appUser);
    // console.log('>>>>> appStatus', appStatus);
    // console.log('>>>>> appUser?._id', appUser?._id);

    if (!appStatus.welcomeCompleted) {
      navigation.navigate('Welcome');
      return;
    }
    if (appUser?._id && !isUserComplete && isFocused) {
      navigation.navigate('Onboarding');
      return;
    }
    if (appUser?._id && !appStatus.tokenExpired && isFocused) {
      navigation.navigate('Home');
      return;
    }
  }, [appUser, appStatus, navigation, isUserComplete, isFocused]);

  return (
    <View style={{ ...styles.container }}>
      <Image source={blessLogo} style={styles.logo} resizeMode="contain" />
      {/* <Text variant="bodyMedium" style={styles.title}>
        {t('LoginScreen.title')}
      </Text> */}
      <LoginGoogleButton />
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
      {currentOffering?.availablePackages.map(pkg => {
        return <Text>{pkg.product.identifier}</Text>;
      })}
    </View>
  );
};

export default LoginScreen;
