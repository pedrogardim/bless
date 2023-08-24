import React from 'react';
import { View, TouchableOpacity } from 'react-native';

import { useRouter } from 'expo-router';
import { ButtonIcon, Text, UserPhoto } from 'uikit';

import { useGetUserProfileQuery } from 'store/userApi';

interface ChatHeaderProps {
  userId?: string;
  targetId: string;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ userId, targetId }) => {
  const { data: userProfile, isLoading } = useGetUserProfileQuery({
    _id: userId,
    targetId
  });

  const router = useRouter();

  const onHeaderPress = () => {
    router.push({
      pathname: '/modal/userprofile',
      params: { userProfileId: userId }
    });
  };

  return (
    <View className="flex-row items-center border-b border-gray-2 pb-1 -mt-3">
      <ButtonIcon
        icon="chevron-left"
        onPress={() => router.back()}
        size="small"
      />
      <TouchableOpacity
        className="flex-row items-center"
        onPress={onHeaderPress}
      >
        <UserPhoto
          loadResolution="sm"
          source={{ uri: userProfile?.profile?.images[0] }}
          className="h-12 w-12 rounded-full ml-2 mr-4"
        />

        <Text bold size="h4">
          {userProfile?.profile?.firstName || ''}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ChatHeader;
