import React from 'react';
import { ScrollView } from 'react-native';
import { Button } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Switch, FormSection as Section, Select } from '@ui/components';

import styles from './styles';
import { setUser } from '../../../../store/appUserSlice';

const SettingScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const logout = () => {
    dispatch(setUser({}));
    navigation.navigate('Login');
  };

  const saveSettings = () => {
    navigation.navigate('Home');
  };

  return (
    <ScrollView style={{ ...styles.container }}>
      <Section title={t('settings.discovery')}>
        <Switch label={t('settings.showMe')} />
        <Select
          label={t('settings.genderPreference')}
          options={['male', 'female', 'all']}
          displayOptions={[
            t('settings.genderOpt.male'),
            t('settings.genderOpt.female'),
            t('settings.genderOpt.all'),
          ]}
        />
        <Select
          label={t('settings.distanceRadius')}
          options={['5', '10', '15', '25', '50', '100', 'unlimited']}
          displayOptions={[
            '5 km',
            '10 km',
            '15 km',
            '25 km',
            '50 km',
            '100 km',
            t('settings.unlimited'),
          ]}
        />
      </Section>
      <Section title={t('settings.pushNotifications')}>
        <Switch label={t('settings.notifications.newMatches')} />
        <Switch label={t('settings.notifications.messages')} />
      </Section>
      <Button
        style={[styles.button, styles.saveButton]}
        mode="contained"
        onPress={saveSettings}>
        {t('settings.save')}
      </Button>
      <Button style={styles.button} textColor="gray" onPress={logout}>
        {t('auth.logout')}
      </Button>
      <Button style={styles.button} onPress={logout}>
        {t('settings.deleteAccount')}
      </Button>
    </ScrollView>
  );
};

export default SettingScreen;
