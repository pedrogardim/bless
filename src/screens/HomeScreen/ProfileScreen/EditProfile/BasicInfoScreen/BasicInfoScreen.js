import React from 'react';
import { ScrollView } from 'react-native';
import { Button } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import {
  Input,
  Select,
  PhotoSelector,
  DatePicker,
  FormSection,
} from '@ui/components';

import styles from './styles';

const BasicInfoScreen = ({
  modifiedUser,
  updateUserProfile,
  saveUserChanges,
}) => {
  const { t } = useTranslation();
  const {
    name,
    profile: { images, place, birthday, height, gender },
  } = modifiedUser;

  return (
    <ScrollView style={styles.container}>
      <PhotoSelector
        images={images}
        onChange={imgs => updateUserProfile('images', imgs)}
      />
      <Input
        maxLength={24}
        label={t('profile.fields.name')}
        placeholder={t('profile.placeholder.name')}
        value={name}
        onChange={text => updateUserProfile('name', text)}
      />
      <Input
        maxLength={24}
        label={t('profile.fields.place')}
        placeholder={t('profile.placeholder.place')}
        value={place}
        onChange={text => updateUserProfile('place', text)}
      />
      <DatePicker
        label={t('profile.fields.birthday')}
        initialDate={birthday}
        onChange={date => updateUserProfile('birthday', date)}
      />
      <FormSection title={t('profile.fields.gender')}>
        <Select
          label={t('profile.placeholder.gender')}
          options={['male', 'female']}
          displayOptions={[
            t('settings.genderOpt.male'),
            t('settings.genderOpt.female'),
          ]}
          value={gender}
          onSelect={opt => updateUserProfile('gender', opt)}
        />
      </FormSection>
      <Input
        maxLength={24}
        label={t('profile.fields.height')}
        placeholder={t('profile.placeholder.height')}
        value={height}
        onChange={text => updateUserProfile('place', height)}
      />
      <Button mode="contained" style={styles.button} onPress={saveUserChanges}>
        {t('settings.save')}
      </Button>
    </ScrollView>
  );
};

export default BasicInfoScreen;
