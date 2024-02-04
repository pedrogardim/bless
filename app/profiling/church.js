import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from 'hooks/useProfilingForm';
import { Button, Container, TagCloud, Text } from 'uikit';
import { churches } from 'utils/church';

const Church = () => {
  const { t } = useTranslation();

  const screen = 'church';
  const { user, isModified, errors, onChange, onSubmit } =
    useProfilingForm(screen);

  return (
    <Container className="flex justify-between">
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>
        <TagCloud
          options={churches.map(opt => ({
            label: t(`churches.${opt}`),
            value: opt
          }))}
          selection={[user.profile.church]}
          onSelect={value => onChange('church', value)}
        />
        {isModified[screen] && !!errors[screen] && (
          <Text size="h7" className="text-danger mt-2">
            {errors[screen]}
          </Text>
        )}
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

export default Church;
