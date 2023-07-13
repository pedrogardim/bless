import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { useDispatch } from 'react-redux';
import { logoutUser, deleteUser } from '@store/appUserSlice';
import { useSelector } from 'react-redux';
import { useRouter, Stack } from 'expo-router';

import {
  Button,
  ButtonBar,
  Container,
  Input,
  ScrollContainer,
  Toggle,
  UserPhoto,
  TextLink,
  Modal,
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

  const [openModal, setOpenModal] = useState<boolean>(false);

  const router = useRouter();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);

  const onLogout = async () => {
    await dispatch(logoutUser(appUser));
    router.replace('/login');
  };

  const onDeleteAccount = async () => {
    await dispatch(deleteUser(appUser));
    router.replace('/login');
  };

  const genderOptions = [
    { label: t('profiling.gender.female'), value: 'female' },
    { label: t('profiling.gender.male'), value: 'male' },
  ];

  return (
    <>
      <Stack.Screen options={{ title: t('profile.title') }} />
      <ScrollContainer className="p-4">
        <View className="gap-y-4 items-center">
          <UserPhoto
            className="h-40 w-40 rounded-full"
            source={{ uri: MOCK_USER.profile.images[0] }}
            buttonIcon="edit"
            onPress={() => router.push('/settings/myphotos')}
            onButtonPress={() => router.push('/settings/myphotos')}
          />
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
          <DatePicker
            initialDate={birthday}
            onChange={setBirthday}
            label={t('profiling.birthday.label')}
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
        <View className="gap-y-8 my-4 items-center">
          <Button label={t('ui.save')} block size="medium" />
          <Button
            label={t('profile.logout')}
            block
            variant="secondary"
            size="small"
            onPress={onLogout}
            className="mb-6"
          />
          <TextLink
            label={t('profile.deleteAccount')}
            align="center"
            className="text-danger text-h5"
            onPress={() => setOpenModal(true)}
          />
        </View>
      </ScrollContainer>
      <Modal
        show={openModal}
        title={t('profile.deleteAccountModal.title')}
        text={t('profile.deleteAccountModal.text')}
        onClose={() => setOpenModal(false)}
        ctaPrimary={{
          label: t('ui.confirm'),
          onPress: onDeleteAccount,
        }}
        ctaSecondary={{
          label: t('ui.cancel'),
          onPress: () => setOpenModal(false),
        }}
        variant="danger"
      />
    </>
  );
}
