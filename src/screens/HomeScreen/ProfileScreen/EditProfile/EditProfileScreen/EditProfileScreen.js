import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import { Button } from 'react-native-paper';

import { Input, ProfileCard } from '@ui/components';

import InterestsModal from '../InterestsModal/InterestsModal';
import MoreAboutMeModal from '../MoreAboutMeModal/MoreAboutMeModal';

import styles from './styles';

const EditProfileScreen = ({
  modifiedUser,
  updateUserProfile,
  saveUserChanges,
  navigation,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const { faithDescription, bio, job, interests, moreAboutMe } =
    modifiedUser.profile;

  const navigateToBasicInfo = () => navigation.navigate('BasicInfo');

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
      <Button mode="contained" style={styles.button} onPress={saveUserChanges}>
        {t('settings.save')}
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default EditProfileScreen;
