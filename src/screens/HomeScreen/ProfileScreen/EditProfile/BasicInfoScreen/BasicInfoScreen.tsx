import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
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

interface User {
  name: string;
  email: string;
  profile: {
    place: string;
    images: string[];
    gender: string;
    birthday: Date;
    height: string;
  };
}

interface BasicInfoScreenProps {
  modifiedUser: User;
  updateUserProfile: (
    key: string,
    value: string | Date | string[] | number,
  ) => void;
  saveUserChanges: () => void;
}

const BasicInfoScreen = ({
  modifiedUser,
  updateUserProfile,
  saveUserChanges,
}: BasicInfoScreenProps) => {
  const { t } = useTranslation();
  const {
    name,
    email,
    profile: { images, place, birthday, height, gender },
  } = modifiedUser;

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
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
        label={t('profile.fields.email')}
        placeholder={t('profile.placeholder.name')}
        value={email}
        disabled
      />
      <Input
        maxLength={24}
        label={t('profile.fields.place')}
        placeholder={t('profile.placeholder.place')}
        value={place}
        onChange={text => updateUserProfile('place', text)}
      />
      <DatePicker
        label={t('profile.fields.birthday') as string}
        initialDate={birthday}
        onChange={(date: Date) => updateUserProfile('birthday', date)}
      />
      <FormSection title={t('profile.fields.gender')} compact>
        <Select
          label={t('profile.placeholder.gender')}
          options={['male', 'female']}
          displayOptions={[
            t('settings.genderOpt.male'),
            t('settings.genderOpt.female'),
          ]}
          value={gender}
          onSelect={(opt: string) => updateUserProfile('gender', opt)}
        />
      </FormSection>
      <Input
        maxLength={24}
        label={t('profile.fields.height')}
        placeholder={t('profile.placeholder.height')}
        value={height}
        onChange={value => updateUserProfile('height', value)}
        inputMode="numeric"
        keyboardType="numeric"
      />
      <Button mode="contained" style={styles.button} onPress={saveUserChanges}>
        {t('settings.save')}
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default BasicInfoScreen;
