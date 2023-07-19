import React, { useState } from 'react';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import {
  Button,
  ButtonBar,
  Input,
  ScrollContainer,
  Toggle,
  TextLink,
} from 'uikit';
import { DatePicker } from 'components';

const MOCK_USER = {
  email: 'redacted@example.com',
  profile: {
    fistName: 'Anna',
    lastName: 'Smith',
    birthday: new Date('2001-06-26'),
    gender: 'female',
    bio: '',
    images: ['https://source.unsplash.com/featured/?young-woman'],
    smoke: true,
    children: false,
  },
};

export default function EditProfile() {
  const { t } = useTranslation();
  const [firstName, setFirstName] = useState(MOCK_USER.profile.fistName);
  const [lastName, setLastName] = useState(MOCK_USER.profile.lastName);
  const [birthday, setBirthday] = useState(MOCK_USER.profile.birthday);
  const [gender, setGender] = useState(MOCK_USER.profile.gender);
  const [bio, setBio] = useState<string>(MOCK_USER.profile.bio);
  const [smoke, setSmoke] = useState<boolean>(MOCK_USER.profile.smoke);
  const [children, setChildren] = useState<boolean>(MOCK_USER.profile.children);

  const genderOptions = [
    { label: t('profiling.gender.female'), value: 'female' },
    { label: t('profiling.gender.male'), value: 'male' },
  ];

  return (
    <>
      <Stack.Screen options={{ title: t('profile.title') }} />
      <ScrollContainer className="p-4">
        <View className="gap-y-4 items-center">
          <Input
            label={t('profiling.name.labelName')}
            placeholder={t('profiling.name.placeholderName')}
            value={firstName}
            onChange={setFirstName}
          />
          <Input
            label={t('profiling.name.labelLastName')}
            placeholder={t('profiling.name.placeholderLastName')}
            value={lastName}
            onChange={setLastName}
          />
          <Input
            disabled
            label={t('profile.fields.email')}
            value={MOCK_USER.email}
          />
          <ButtonBar
            options={genderOptions}
            value={gender}
            label={t('profiling.gender.title')}
            onChange={setGender}
          />
          <DatePicker
            initialDate={birthday}
            onChange={setBirthday}
            label={t('profiling.birthday.label')}
          />
          <Input
            label={t('profile.fields.bio')}
            placeholder={t('profile.placeholder.bio')}
            type="textarea"
            value={bio}
            onChange={setBio}
          />
          <Toggle
            onPress={() => setSmoke(p => !p)}
            checked={smoke}
            label={t('profile.fields.smoke')}
          />
          <Toggle
            onPress={() => setChildren(p => !p)}
            checked={children}
            label={t('profile.fields.haveChildren')}
          />
        </View>
        <Button
          label={t('ui.save')}
          block
          size="medium"
          className="mt-8 mb-6"
        />
      </ScrollContainer>
    </>
  );
}
