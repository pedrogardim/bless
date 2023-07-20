import React, { useState } from 'react';
import { Stack, Link } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import useProfilingForm from '@hooks/useProfilingForm';
import { getExpoPushToken } from '@utils/notificationsUtils';
import {
  Button,
  Container,
  Text,
  Banner,
  Image,
  Spinner,
  TextLink,
} from 'uikit';

const Notifications = () => {
  const screen = 'notifications';
  const { t } = useTranslation();
  const { onChange, onProfilingDone, onSubmit } = useProfilingForm(screen);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandle = async () => {
    setIsLoading(true);
    const userToken = await getExpoPushToken();
    console.log('userToken', userToken);
    setIsLoading(false);
    if (userToken) {
      onChange(screen, userToken);
    }
    onProfilingDone();
  };

  const renderNextButton = () => {
    return (
      <Link replace href="/main/discover" className="mt-2" asChild>
        <TextLink label={t('profiling.skip')} className="text-h5 text-gray-3" />
      </Link>
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerRight: () => renderNextButton() }} />

      <Container className="flex gap-y-8 justify-between">
        {isLoading && <Spinner label="Loading" />}

        <View>
          <Text size="h2" bold className="mt-8 mb-2">
            {t(`profiling.${screen}.title`)}
          </Text>
          <Text size="h6" className="text-gray-3 mb-4">
            {t(`profiling.${screen}.description`)}
          </Text>
          <Image
            source={require('@assets/images/profiling-notifications.jpg')}
            className="w-[180] h-[180] object-contain self-center mb-4 rounded-full"
          />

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

export default Notifications;
