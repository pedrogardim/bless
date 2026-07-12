import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { ButtonIcon } from 'uikit';
import { theme } from '../../tailwind.config';

const AuthStack = () => {
  const router = useRouter();
  const { colors } = theme.extend;

  const renderBackButton = () => {
    return <ButtonIcon icon="chevron-left" onPress={() => router.back()} />;
  };

  return (
    <Stack
      screenOptions={{
        title: null,
        headerBackTitleVisible: false,
        headerTintColor: '#FFFFFF',
        headerTransparent: true,
        headerStyle: { backgroundColor: colors.background },
        headerLeft: renderBackButton
      }}
    />
  );
};

export default AuthStack;
