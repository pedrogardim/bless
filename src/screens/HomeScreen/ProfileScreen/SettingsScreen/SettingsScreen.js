import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { Button } from 'react-native-paper';

import { HeaderBackButton } from '@react-navigation/elements';

import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { Switch, FormSection as Section, Slider } from '@ui/components';

import styles from './styles';
import { updateUser, logoutUser, deleteUser } from '@store/appUserSlice';

const SettingScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { appUser } = useSelector(state => state.appUser);
  const [isScrollBlocked, setIsScrollBlocked] = useState(false);
  const dispatch = useDispatch();

  const [preferences, setPreferences] = useState(
    JSON.parse(JSON.stringify(appUser.preferences)),
  );
  const [isModified, setIsModified] = useState(false);

  const logout = async () => {
    await dispatch(logoutUser(appUser));
    navigation.navigate('Login');
  };

  const openDeleteAlert = item => {
    Alert.alert(t('settings.deleteUser'), t('settings.deleteConfirm'), [
      { text: t('ui.cancel'), style: 'cancel' },

      {
        text: t('ui.delete'),
        onPress: openDeleteConfimationAlert,
        style: 'destructive',
      },
    ]);
  };

  const openDeleteConfimationAlert = item => {
    Alert.alert(t('settings.deleteUser'), t('settings.deleteAreYouSure'), [
      { text: t('ui.cancel'), style: 'cancel' },
      {
        text: t('ui.delete'),
        onPress: () => removeUser(),
        style: 'destructive',
      },
    ]);
  };

  const removeUser = () => {
    navigation.navigate('Login');
    dispatch(deleteUser(appUser._id));
  };

  const updatePreferences = (key, value) => {
    setIsModified(true);
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const saveSettings = useCallback(() => {
    dispatch(updateUser(appUser._id, { ...appUser, preferences: preferences }));
    setIsModified(false);
    navigation.navigate('Home');
  }, [appUser, dispatch, navigation, preferences]);

  const createUnsavedAlert = useCallback(
    () =>
      Alert.alert(
        t('profile.alert.youHaveUnsavedChanges'),
        t('profile.alert.keepOrDiscart'),
        [
          {
            text: t('ui.discart'),
            onPress: () => navigation.goBack(),
            style: 'destructive',
          },
          { text: t('ui.save'), onPress: saveSettings },
        ],
      ),
    [navigation, saveSettings, t],
  );

  const handleNavBack = useCallback(() => {
    isModified ? createUnsavedAlert() : navigation.goBack();
  }, [isModified, createUnsavedAlert, navigation]);

  useEffect(() => {
    const renderBackButton = props => (
      <HeaderBackButton
        {...props}
        style={styles.headerBackButton}
        labelVisible={true}
        label={t('navigation.back')}
        onPress={handleNavBack}
      />
    );
    navigation.setOptions({
      headerLeft: renderBackButton,
    });
  }, [navigation, handleNavBack, t]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      scrollEnabled={!isScrollBlocked}
    >
      <Section title={t('settings.visibility')}>
        <Switch
          label={t('settings.showMe')}
          value={preferences.showMe}
          onChange={v => updatePreferences('showMe', v)}
        />
        {/* <Switch
          label={t('settings.showMen')}
          value={preferences.showMen}
          onChange={v => updatePreferences('showMen', v)}
        />
        <Switch
          label={t('settings.showWomen')}
          value={preferences.showWomen}
          onChange={v => updatePreferences('showWomen', v)}
        /> */}
      </Section>
      <Slider
        title={t('settings.distanceRadius')}
        min={1}
        max={7}
        sliderValue={preferences.distance}
        step={1}
        setIsScrollBlocked={setIsScrollBlocked}
        valuesMap={[0, 10, 25, 50, 100, 200, 500, 99999]}
        labelFunction={x => (x === 99999 ? 'Ilimitado' : x + ' km')}
        onChange={v => updatePreferences('distance', v)}
      />
      <Slider
        title={t('settings.age')}
        min={18}
        max={70}
        sliderValue={preferences.ageRange}
        step={1}
        setIsScrollBlocked={setIsScrollBlocked}
        labelFunction={x => `Entre ${x[0]} e ${x[1] < 70 ? x[1] : '70+'} anos`}
        onChange={v => updatePreferences('ageRange', v)}
      />

      <Section title={t('settings.pushNotifications')}>
        <Switch label={t('settings.notifications.newMatches')} />
        <Switch label={t('settings.notifications.messages')} />
      </Section>
      <Button
        style={[styles.button, styles.saveButton]}
        mode="contained"
        onPress={saveSettings}
      >
        {t('settings.save')}
      </Button>
      <Button style={styles.button} textColor="gray" onPress={logout}>
        {t('auth.logout')}
      </Button>
      <Button style={styles.button} onPress={openDeleteAlert}>
        {t('settings.deleteAccount')}
      </Button>
    </ScrollView>
  );
};

export default SettingScreen;
