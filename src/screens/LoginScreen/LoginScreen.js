import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { useSelector, useDispatch } from 'react-redux';
import { loadUser, setUser } from '../../store/userSlice';
import { setAppStatusVar } from '../../store/appStatusSlice';

import { useTranslation } from 'react-i18next';

import styles from './styles';

const LoginScreen = ({ navigation }) => {
  const { user } = useSelector(state => state.user);
  const { appStatus } = useSelector(state => state.appStatus);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    console.log('user', user);
    if (!appStatus.welcomeCompleted) navigation.navigate('Welcome');
    else if (user) navigation.navigate('Home');
  }, []);

  const handleSkip = () => navigation.navigate('Onboarding');

  return (
    <View style={{ ...styles.container }}>
      <Button
        mode="outlined"
        icon="google"
        textColor="gray"
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}>
        {t('LoginScreen.googleButton')}
      </Button>
      <Button
        mode="contained"
        icon="facebook"
        style={{ ...styles.button, backgroundColor: '#3b5998' }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}>
        {t('LoginScreen.facebookButton')}
      </Button>
      <Button
        mode="contained"
        icon="email"
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={handleSkip}>
        {t('LoginScreen.emailButton')}
      </Button>
      <Text>userId: {user?._id}</Text>
      <Text>First name: {user?.first_name}</Text>
      <Button
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() => dispatch(loadUser('5cd2c4ac316e120af4d5f2c0'))}
        mode="outlined">
        Get User name
      </Button>
      <Button
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() =>
          dispatch(
            setUser({
              _id: '5cd31a95fd816b834d5c0cxx',
              first_name: 'Test name',
            }),
          )
        }
        mode="outlined">
        Set User name
      </Button>
      <Button
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() => dispatch(setUser(null))}
        mode="outlined">
        Set empty User
      </Button>
      <Text>
        welcomeCompleted: {appStatus?.welcomeCompleted ? 'true' : 'false'}
      </Text>
      <Button
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() =>
          dispatch(
            setAppStatusVar({
              key: 'welcomeCompleted',
              value: true,
            }),
          )
        }
        mode="outlined">
        Set welcomeCompleted true
      </Button>
      <Button
        style={{ ...styles.button }}
        contentStyle={styles.buttonContent}
        onPress={() =>
          dispatch(
            setAppStatusVar({
              key: 'welcomeCompleted',
              value: false,
            }),
          )
        }
        mode="outlined">
        Set welcomeCompleted false
      </Button>
    </View>
  );
};

export default LoginScreen;
