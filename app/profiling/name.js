import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from '@hooks/useProfilingForm';
import { Input, Button, Container, Text } from 'uikit';

const Name = () => {
  const { t } = useTranslation();
  const screen = 'name';
  const { user, errors, onChange, onSubmit, isModified } = useProfilingForm(
    'firstName',
    'lastName',
  );

  return (
    <Container className="flex gap-y-8 justify-between" avoidKeyboard>
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>
        <Input
          className="mb-4"
          label={t(`profiling.${screen}.labelName`)}
          placeholder={t(`profiling.${screen}.placeholderName`)}
          onChange={text => onChange('firstName', text)}
          value={user.profile.firstName}
          error={isModified.firstName && !!errors.firstName}
          helperText={isModified.firstName && errors.firstName}
        />
        <Input
          label={t(`profiling.${screen}.labelLastName`)}
          placeholder={t(`profiling.${screen}.placeholderLastName`)}
          onChange={text => onChange('lastName', text)}
          value={user.profile.lastName}
          error={isModified.lastName && !!errors.lastName}
          helperText={isModified.lastName && errors.lastName}
        />
      </View>
      <Button
        onPress={() => onSubmit('/profiling/birthday')}
        block
        label={t('profiling.next')}
        icon="chevron-right"
      />
    </Container>
  );
};

export default Name;
