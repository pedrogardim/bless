import React from 'react';
import { useRouter, Stack, usePathname } from 'expo-router';
// import { theme } from '../../tailwind.config';

import { View } from 'react-native';

import { ButtonIcon, Container, Text } from 'uikit';
import { useTranslation } from 'react-i18next';

const SettingsLayout = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const path = usePathname();
  // const { colors } = theme;

  //TODO translation
  const screenName = {
    '/settings/edit': t('Editar perfil'),
  }[path];

  const renderHeader = props => (
    <View className="flex-row items-center">
      <Text size="h3" bold className="absolute w-full text-center">
        {screenName}
      </Text>
      <ButtonIcon
        icon="chevron-left"
        onPress={() => router.back()}
        size="medium"
        className=""
      />
    </View>
  );

  return (
    <Container>
      <Stack
        screenOptions={{
          // headerShown: false,
          header: renderHeader,
        }}
      />
    </Container>
  );
};

export default SettingsLayout;
