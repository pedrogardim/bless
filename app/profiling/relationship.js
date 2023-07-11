import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useFormValidate from '@hooks/useFormValidate';
import { Select, Button, Container, Text } from 'uikit';

const Relationship = () => {
  const screen = 'relationship';
  const { t } = useTranslation();
  const { user, isTouched, errorMessage, onChange, onSubmit } =
    useFormValidate(screen);

  const options = [
    { label: t('profiling.relationship.friendship'), value: 'friendship' },
    { label: t('profiling.relationship.dating'), value: 'dating' },
    { label: t('profiling.relationship.wedding'), value: 'wedding' },
    { label: t('profiling.relationship.any'), value: 'any' },
  ];

  return (
    <Container className="flex gap-y-8 justify-between">
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>

        <Select
          options={options}
          value={user.preferences.relationship}
          onSelect={selected => onChange(screen, selected)}
          error={isTouched && errorMessage}
          helperText={isTouched && errorMessage}
        />
      </View>

      <Button
        onPress={() => onSubmit('/profiling/images')}
        block
        label={t('profiling.next')}
        icon="chevron-right"
      />
    </Container>
  );
};

export default Relationship;
