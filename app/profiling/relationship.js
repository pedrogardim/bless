import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from 'hooks/useProfilingForm';
import { Select, Button, Container, Text } from 'uikit';

const Relationship = () => {
  const screen = 'relationship';
  const { t } = useTranslation();
  const { user, isModified, errorMessage, onChange, onSubmit } =
    useProfilingForm(screen);

  const options = [
    { label: t('profiling.relationship.friendship'), value: 'friendship' },
    { label: t('profiling.relationship.dating'), value: 'dating' },
    { label: t('profiling.relationship.wedding'), value: 'wedding' },
    { label: t('profiling.relationship.any'), value: 'any' }
  ];

  return (
    <Container className="flex gap-y-8 justify-between">
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>

        <Select
          options={options}
          value={user.filter.relationship}
          onSelect={selected => onChange(screen, selected)}
          error={isModified && errorMessage}
          helperText={isModified && errorMessage}
        />
      </View>

      <Button
        onPress={() => onSubmit('/profiling/faithDescription')}
        block
        label={t('profiling.next')}
        icon="chevron-right"
      />
    </Container>
  );
};

export default Relationship;
