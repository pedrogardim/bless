import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from 'hooks/useProfilingForm';
import {
  Button,
  Container,
  TagCloud,
  Text,
  Banner,
  ScrollContainer
} from 'uikit';
import { churches } from 'utils/church';

const Church = () => {
  const { t } = useTranslation();

  const screen = 'church';
  const { user, isModified, errors, onChange, onSubmit } =
    useProfilingForm(screen);

  return (
    <ScrollContainer>
      <Container className="flex justify-between">
        <View className="mb-8">
          <Text size="h2" bold className="mt-8 mb-2">
            {t(`profiling.${screen}.title`)}
          </Text>
          <Text size="h6" className="text-gray-3 mb-3">
            {t(`profiling.${screen}.description`)}
          </Text>
          <Banner
            variant="warning"
            title={t(`profiling.${screen}.bannerTitle`)}
            text={t(`profiling.${screen}.bannerText`)}
            className="mb-4"
          />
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
    </ScrollContainer>
  );
};

export default Church;
