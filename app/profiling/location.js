import React, { useState } from 'react';
import { Stack, Link } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from 'hooks/useProfilingForm';
import { getLocation } from 'utils/locationUtils';
import { Button, Container, Text, Banner, Image, TextLink } from 'uikit';
import { LoadingIndicator } from 'components';

const Location = () => {
  const screen = 'location';
  const { t } = useTranslation();
  const { onChange, onSubmit } = useProfilingForm(screen);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandle = async () => {
    setIsLoading(true);
    const userLocation = await getLocation();
    setIsLoading(false);
    if (userLocation) {
      onChange(screen, userLocation);
    }
    onSubmit('/profiling/notifications');
  };

  const renderNextButton = () => {
    return (
      <Link href="/profiling/notifications" className="mt-2" asChild>
        <TextLink label={t('profiling.skip')} className="text-h5 text-gray-3" />
      </Link>
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerRight: () => renderNextButton() }} />
      <Container className="flex gap-y-8 justify-between">
        {isLoading && <LoadingIndicator label="Loading" />}
        <View>
          <Text size="h2" bold className="mt-8 mb-8">
            {t(`profiling.${screen}.title`)}
          </Text>
          <Image
            source={require('assets/images/profiling-location.jpg')}
            className="w-[180] h-[180] object-contain self-center mb-4 rounded-full"
          />
          <Text size="h6" className="text-gray-3 mb-4">
            {t(`profiling.${screen}.description`)}
          </Text>
          <Banner
            variant="success"
            title={t(`profiling.${screen}.bannerTitle`)}
            text={t(`profiling.${screen}.bannerText`)}
            className="mb-4"
          />
        </View>
        <Button
          onPress={onSubmitHandle}
          block
          label={t('profiling.activateLocation')}
          icon="chevron-right"
        />
      </Container>
    </>
  );
};

export default Location;
