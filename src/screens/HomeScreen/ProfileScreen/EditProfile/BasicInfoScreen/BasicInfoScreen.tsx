import React, { useEffect } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Button } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import {
  HeaderBackButton,
  HeaderBackButtonProps,
} from '@react-navigation/elements';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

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

interface BasicInfoScreenProps extends NativeStackScreenProps<{}> {
  modifiedUser: User;
  updateUserProfile: (
    key: string,
    value: string | Date | string[] | number,
  ) => void;
  saveUserChanges: () => void;
  fieldErrors: { [key: string]: string };
}

const BasicInfoScreen = ({
  navigation,
  modifiedUser,
  updateUserProfile,
  saveUserChanges,
  fieldErrors,
}: BasicInfoScreenProps) => {
  const { t } = useTranslation();
  const {
    name,
    email,
    profile: { images, place, birthday, height, gender },
  } = modifiedUser;

  const hasErrors = Object.keys(fieldErrors).length > 0;

  useEffect(() => {
    const basicInfoHasErrors = Object.keys(fieldErrors).some(e =>
      ['images', 'place', 'name', 'birthday'].includes(e),
    );

    const renderBackButton = (props: HeaderBackButtonProps) => (
      <HeaderBackButton
        {...props}
        style={styles.headerBackButton}
        onPress={() => navigation.goBack()}
        labelVisible={true}
        label={t('navigation.back') as string}
        disabled={basicInfoHasErrors}
      />
    );

    navigation.setOptions({ headerLeft: renderBackButton });
  }, [fieldErrors, navigation, t]);

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <PhotoSelector
        images={images}
        onChange={imgs => updateUserProfile('images', imgs)}
        error={fieldErrors.images}
      />
      <Input
        maxLength={24}
        label={t('profile.fields.name')}
        placeholder={t('profile.placeholder.name')}
        value={name}
        onChange={text => updateUserProfile('name', text)}
        error={fieldErrors.name}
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
        error={fieldErrors.place}
      />
      <DatePicker
        label={t('profile.fields.birthday') as string}
        initialDate={birthday}
        onChange={(date: Date) => updateUserProfile('birthday', date)}
        error={fieldErrors.birthday}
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
      <Button
        mode="contained"
        style={styles.button}
        onPress={saveUserChanges}
        disabled={hasErrors}
      >
        {t('settings.save')}
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default BasicInfoScreen;
