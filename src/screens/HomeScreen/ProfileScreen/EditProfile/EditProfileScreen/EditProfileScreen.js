import React from 'react';
import { Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-native-paper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import { Input, ProfileCard } from '@ui/components';
import { logoutUser, deleteUser } from '@store/appUserSlice';

import InterestsModal from '../InterestsModal/InterestsModal';
import MoreAboutMeModal from '../MoreAboutMeModal/MoreAboutMeModal';

import styles from './styles';

const EditProfileScreen = ({
  modifiedUser,
  updateUserProfile,
  saveUserChanges,
  navigation,
  fieldErrors,
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { faithDescription, bio, job, interests, moreAboutMe } =
    modifiedUser.profile;

  const hasErrors = Object.keys(fieldErrors).length > 0;

  const navigateToBasicInfo = () => navigation.navigate('BasicInfo');

  const logout = async () => {
    await dispatch(logoutUser(modifiedUser));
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
    dispatch(deleteUser(modifiedUser._id));
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <ProfileCard onPress={navigateToBasicInfo} user={modifiedUser} />
      <Input
        maxLength={60}
        label={t('profile.fields.faithDescription')}
        placeholder={t('profile.placeholder.faithDescription')}
        value={faithDescription}
        onChange={text => updateUserProfile('faithDescription', text)}
        error={fieldErrors.faithDescription}
      />
      <Input
        multiline
        maxLength={150}
        label={t('profile.fields.bio')}
        placeholder={t('profile.placeholder.bio')}
        value={bio}
        onChange={text => updateUserProfile('bio', text)}
      />
      <Input
        id="job"
        maxLength={60}
        label={t('profile.fields.job')}
        placeholder={t('profile.placeholder.job')}
        value={job}
        onChange={text => updateUserProfile('job', text)}
      />
      <InterestsModal
        selection={interests}
        onChange={sel => updateUserProfile('interests', sel)}
      />
      <MoreAboutMeModal
        selection={moreAboutMe}
        onChange={sel => updateUserProfile('moreAboutMe', sel)}
      />
      <Button
        mode="contained"
        style={[styles.button, styles.saveButton]}
        onPress={saveUserChanges}
        disabled={hasErrors}
      >
        {t('settings.save')}
      </Button>
      <Button style={styles.button} textColor="gray" onPress={logout}>
        {t('auth.logout')}
      </Button>
      <Button style={styles.button} onPress={openDeleteAlert}>
        {t('settings.deleteAccount')}
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default EditProfileScreen;
