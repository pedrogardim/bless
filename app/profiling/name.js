import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useFormValidate from '@hooks/useFormValidate';
import { Input, Button, Container, Text } from 'uikit';

const Name = () => {
  const { t } = useTranslation();
  const screen = 'name';
  const { user, isTouched, errorMessage, onChange, onSubmit } =
    useFormValidate(screen);

  return (
    <Container className="flex gap-y-8 justify-between">
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>

        <Input
          label={t(`profiling.${screen}.labelName`)}
          placeholder={t(`profiling.${screen}.placeholderName`)}
          onChange={text => onChange('name', text)}
          value={user.name}
          error={isTouched && !!errorMessage}
          helperText={isTouched && errorMessage}
          className="mb-4"
        />

        <Input
          label={t(`profiling.${screen}.labelLastName`)}
          placeholder={t(`profiling.${screen}.placeholderLastName`)}
          onChange={text => onChange('lastname', text)}
          value={user.lastname}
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
