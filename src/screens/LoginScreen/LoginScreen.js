import React, { useEffect } from 'react';
import { View, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useIsFocused } from '@react-navigation/native';

import LoginGoogleButton from './LoginGoogleButton';
import LoginFacebookButton from './LoginFacebookButton';

import blessLogo from '../../../assets/images/bless-logo-color.png';

import styles from './styles';

const LoginScreen = ({ navigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const { t } = useTranslation();
  const isFocused = useIsFocused();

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
<<<<<<< HEAD
    // console.log('>>>>> appUser', appUser);
    // console.log('>>>>> appStatus', appStatus);
    // console.log('>>>>> appUser?._id', appUser?._id);

    if (!appStatus.welcomeCompleted) {
      navigation.navigate('Welcome');
      return;
    }
    if (appUser?._id && !isUserComplete) {
      navigation.navigate('Onboarding');
      return;
    }
    if (appUser?._id && !appStatus.tokenExpired) {
      navigation.navigate('Home');
      return;
    }
  }, [appUser, appStatus, navigation, isUserComplete, isFocused]);
=======
    if (isFocused) {
      if (!appStatus.welcomeCompleted) {
        navigation.navigate('Welcome');
        return;
      }
      if (!isUserComplete) {
        navigation.navigate('Onboarding');
      }
      if (appUser?._id && !appStatus.tokenExpired) {
        navigation.navigate('Swipe');
      }
    }
  }, [appUser?._id, appStatus, navigation, isUserComplete, isFocused]);
>>>>>>> 478d7ef (implement jwt token)

  return (
    <View style={{ ...styles.container }}>
      <Image source={blessLogo} style={styles.logo} resizeMode="contain" />
      <Text variant="bodyMedium" style={styles.title}>
        {t('LoginScreen.title')}
      </Text>
      <LoginGoogleButton />
      <LoginFacebookButton />
      <View style={styles.noteView}>
        <Text varian="bodySmall" style={styles.noteText}>
          {t('LoginScreen.agreeText')}{' '}
          <Text style={styles.textUnderline}>
            {t('LoginScreen.agreeText2')}.
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;
