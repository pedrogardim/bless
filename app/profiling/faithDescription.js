import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from 'hooks/useProfilingForm';
import { Input, Button, Container, Text } from 'uikit';

const Name = () => {
  const { t } = useTranslation();
  const screen = 'faithDescription';
  const { user, errors, onChange, onSubmit, isModified } =
    useProfilingForm(screen);

  return (
    <Container className="flex gap-y-8 justify-between" avoidKeyboard>
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>
        <Text size="h6" className="text-gray-3 mb-6">
          {t(`profiling.${screen}.description`)}
        </Text>
        <Input
          type="textarea"
          className="mb-4"
          placeholder={t(`profiling.${screen}.placeholder`)}
          onChange={text => onChange('faithDescription', text)}
          value={user.profile.faithDescription}
          error={isModified.faithDescription && !!errors.faithDescription}
          helperText={isModified.faithDescription && errors.faithDescription}
        />
      </View>
      <Button
        onPress={() => onSubmit('/profiling/church')}
        block
        label={t('profiling.next')}
        icon="chevron-right"
      />
    </Container>
  );
};

export default Name;
