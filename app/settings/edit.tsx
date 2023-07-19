import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useRouter, Stack, useNavigation } from 'expo-router';

import {
  Button,
  ButtonBar,
  Input,
  ScrollContainer,
  Toggle,
  UserPhoto,
  Modal,
} from 'uikit';
import { DatePicker } from 'components';
import useProfileForm from '@hooks/useProfileForm';

export default function EditProfile() {
  const { t } = useTranslation();
  const router = useRouter();
  const navigation = useNavigation();

  const [discardChangesModal, setDiscardChangesModal] =
    useState<boolean>(false);

  const { user, errors, isModified, onChange, onSave } = useProfileForm();

  const {
    firstName,
    lastName,
    birthday,
    gender,
    bio,
    smoke,
    children,
    images,
  } = user.profile || {};

  const genderOptions = [
    { label: t('profiling.gender.female'), value: 'female' },
    { label: t('profiling.gender.male'), value: 'male' },
  ];

  useEffect(() => {
    let event = navigation.addListener('beforeRemove', e => {
      if (!isModified.current) {
        return;
      }
      e.preventDefault();
      setDiscardChangesModal(true);
    });
    return () => {
      event();
    };
  }, [isModified, navigation]);

  return (
    <>
      <Stack.Screen options={{ title: t('profile.title') }} />
      <ScrollContainer className="p-4">
        <View className="gap-y-4 items-center">
          <UserPhoto
            className="h-40 w-40 rounded-full"
            source={{ uri: images && images[0] }}
            buttonIcon="edit"
            onPress={() => router.push('/settings/myphotos')}
            onButtonPress={() => router.push('/settings/myphotos')}
          />
          <Input
            label={t('profiling.name.labelName')}
            placeholder={t('profiling.name.placeholderName')}
            value={firstName}
            onChange={v => onChange('firstName', v)}
            error={!!errors?.firstName}
            helperText={errors.firstName}
          />
          <Input
            label={t('profiling.name.labelLastName')}
            placeholder={t('profiling.name.placeholderLastName')}
            value={lastName}
            onChange={v => onChange('lastName', v)}
            error={!!errors.lastName}
            helperText={errors.lastName}
          />
          <DatePicker
            date={birthday}
            onChange={v => onChange('birthday', v)}
            label={t('profiling.birthday.label')}
            error={!!errors.birthday}
            helperText={errors.birthday}
          />
          <Input
            disabled
            label={t('profile.fields.email')}
            value={user.email}
          />
          <ButtonBar
            options={genderOptions}
            value={gender}
            label={t('profiling.gender.title')}
            onChange={v => onChange('gender', v)}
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
            onChange={v => onChange('bio', v)}
          />
          <Toggle
            onPress={() => onChange('smoke', !smoke)}
            checked={smoke}
            label={t('profile.fields.smoke')}
          />
          <Toggle
            onPress={() => onChange('children', !children)}
            checked={children}
            label={t('profile.fields.haveChildren')}
          />
        </View>
        <View className="gap-y-8 my-4 items-center">
          <Button
            label={t('ui.save')}
            block
            size="medium"
            onPress={onSave}
            disabled={Object.keys(errors).length > 0}
          />
        </View>
      </ScrollContainer>

      <Modal
        show={discardChangesModal}
        title={t('profile.discardChangesModal.title')}
        text={t('profile.discardChangesModal.text')}
        onClose={() => setDiscardChangesModal(false)}
        ctaPrimary={{
          label: t('ui.discart'),
          onPress: () => {
            isModified.current = false;
            router.back();
          },
        }}
        ctaSecondary={{
          label: t('ui.cancel'),
          onPress: () => setDiscardChangesModal(false),
        }}
        variant="danger"
      />
    </>
  );
}
