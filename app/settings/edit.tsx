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
  TagCloud
} from 'uikit';
import { DatePicker } from 'components';
import useProfileForm from 'hooks/useProfileForm';
import { churches } from 'utils/church';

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
    faithDescription,
    birthday,
    gender,
    maritalStatus,
    drinkingHabits,
    bio,
    church,
    children,
    images
  } = user.profile || {};

  const genderOptions = [
    { label: t('profiling.gender.female'), value: 'female' },
    { label: t('profiling.gender.male'), value: 'male' }
  ];

  const maritalStatusOptions = [
    { label: t(`profiling.maritalStatus.${gender}.single`), value: 'single' },
    {
      label: t(`profiling.maritalStatus.${gender}.divorced`),
      value: 'divorced'
    },
    { label: t(`profiling.maritalStatus.${gender}.widow`), value: 'widow' }
  ];

  const drinkingHabitsOptions = [
    { label: t('profiling.drinkingHabits.yes'), value: 'yes' },
    { label: t('profiling.drinkingHabits.no'), value: 'no' },
    { label: t('profiling.drinkingHabits.sometimes'), value: 'sometimes' }
  ];

  useEffect(() => {
    const event = navigation.addListener('beforeRemove', e => {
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
          <ButtonBar
            options={genderOptions}
            value={gender}
            label={t('profiling.gender.title')}
            onChange={v => onChange('gender', v)}
          />
          <DatePicker
            date={new Date(birthday)}
            onChange={v => onChange('birthday', v.toJSON())}
            label={t('profiling.birthday.label')}
            error={!!errors.birthday}
            helperText={errors.birthday}
          />

          <Input
            label={t('profiling.faithDescription.title')}
            placeholder={t('profiling.faithDescription.placeholder')}
            type="textarea"
            value={faithDescription}
            onChange={v => onChange('faithDescription', v)}
            error={!!errors.faithDescription}
            helperText={errors.faithDescription}
          />
          <TagCloud
            options={churches.map(opt => ({
              label: t(`churches.${opt}`),
              value: opt
            }))}
            selection={[church]}
            onSelect={value => onChange('church', value)}
            label={t(`profiling.church.title`)}
          />
          <Input
            label={t('profile.fields.bio')}
            placeholder={t('profile.placeholder.bio')}
            type="textarea"
            value={bio}
            onChange={v => onChange('bio', v)}
            error={!!errors.bio}
            helperText={errors.bio}
          />
          <ButtonBar
            options={maritalStatusOptions}
            value={maritalStatus}
            label={t('profiling.maritalStatus.title')}
            onChange={v => onChange('maritalStatus', v)}
          />
          <ButtonBar
            options={drinkingHabitsOptions}
            value={drinkingHabits}
            label={t('profiling.drinkingHabits.title')}
            onChange={v => onChange('drinkingHabits', v)}
          />
          <Toggle
            onPress={() => onChange('children', !children)}
            checked={children}
            label={t('profile.fields.haveChildren')}
          />
          <Input
            disabled
            label={t('profile.fields.email')}
            value={user.email}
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
          }
        }}
        ctaSecondary={{
          label: t('ui.cancel'),
          onPress: () => setDiscardChangesModal(false)
        }}
        variant="warning"
      />
    </>
  );
}
