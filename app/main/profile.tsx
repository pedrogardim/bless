import React from 'react';
import { View } from 'react-native';
import { Link } from 'expo-router';
import { Text, ButtonIcon, UserPhoto } from 'uikit';
import { useSelector } from 'react-redux';

export default function Login() {
  const { appUser } = useSelector(state => state.appUser);
  return (
    <View className="flex-1 gap-y-6 items-center">
      {appUser.profile.images[0] && (
        <UserPhoto
          source={{ uri: appUser.profile.images[0] }}
          className="w-[176]"
        />
      )}
      <Text size="h3" bold>
        {appUser.name} {appUser.lastname}
      </Text>
      <View className="w-full flex-row gap-x-16 justify-center">
        <View className="gap-2">
          <Link href="/settings/edit" asChild>
            <ButtonIcon icon="account" size="medium" variant="primary" />
          </Link>
          <Text className="text-center">Perfil</Text>
        </View>

        <View className="gap-2">
          <Link href="/settings/interests" asChild>
            <ButtonIcon icon="tag-outline" size="medium" variant="primary" />
          </Link>
          <Text className="text-center">Interesses</Text>
        </View>
      </View>
    </View>
  );
}
