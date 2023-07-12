import React from 'react';
import { useRouter, Stack, usePathname, Slot } from 'expo-router';

import { View } from 'react-native';

import { ButtonIcon, Container, Text } from 'uikit';
import { useTranslation } from 'react-i18next';

const SettingsLayout = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const path = usePathname();

  const screenName = {
    '/settings/edit': t('profile.title'),
    '/settings/myphotos': t('profile.images.title'),
    '/settings/interests': t('profiling.interests.title'),
  }[path];

  const goBack = () => {
    path === '/settings/myphotos'
      ? router.push('/settings/edit')
      : router.back();
  };

  const renderHeader = props => (
    <View className="flex-row items-center bg-background">
      <Text size="h3" bold className="absolute w-full text-center">
        {screenName}
      </Text>
      <ButtonIcon icon="chevron-left" onPress={goBack} size="medium" />
    </View>
  );

  const screenOptions = {
    header: renderHeader,
    headerTransparent: true,
  };

  return (
    <Container>
      <Stack screenOptions={screenOptions} />
    </Container>
  );
};

export default SettingsLayout;
