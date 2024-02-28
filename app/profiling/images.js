import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from 'hooks/useProfilingForm';
import { Button, Container, Text, Banner } from 'uikit';
import { PhotoSelector } from 'components';

const Images = () => {
  const screen = 'images';
  const { t } = useTranslation();
  const { user, isModified, errorMessage, onChange, onSubmit } =
    useProfilingForm(screen);

  return (
    <Container className="flex gap-y-8 justify-between">
      <View>
        <Text size="h2" bold className="mt-8 mb-2">
          {t(`profiling.${screen}.title`)}
        </Text>
        <Text size="h6" className="text-gray-3 mb-6">
          {t(`profiling.${screen}.description`)}
        </Text>
        <Banner
          variant="success"
          title={t(`profiling.${screen}.bannerTitle`)}
          text={t(`profiling.${screen}.bannerText`)}
          className="mb-4"
        />
        <PhotoSelector
          images={user.profile.images}
          onChange={images => onChange(screen, images)}
        />
        {isModified && errorMessage && (
          <Text size="h7" className="text-danger mt-2">
            {errorMessage}
          </Text>
        )}
      </View>

      <Button
        onPress={() => onSubmit('/profiling/interests')}
        block
        label={t('profiling.next')}
        icon="chevron-right"
      />
    </Container>
  );
};

export default Images;
