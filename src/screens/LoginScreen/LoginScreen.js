import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector } from 'react-redux';

import LoginGoogleButton from './LoginGoogleButton';

import { useTranslation } from 'react-i18next';

import styles from './styles';

const LoginScreen = ({ navigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const { t } = useTranslation();

  useEffect(() => {
    if (!appStatus.welcomeCompleted) {
      navigation.navigate('Welcome');
    } else if (appUser?._id) {
      navigation.navigate('Home');
    }
  }, [appStatus.welcomeCompleted, appUser?._id, navigation]);

  useEffect(() => {
    if (appUser?._id) {
      navigation.navigate('Home');
    }
  }, [appUser, navigation]);

  return (
    <View style={{ ...styles.container }}>
      <LoginGoogleButton />
      <View style={styles.noteView}>
        <Text varian="bodySmall" style={styles.noteText}>
          {t('LoginScreen.agreeText')}
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;
