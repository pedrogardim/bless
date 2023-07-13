import React from 'react';
import { View, TouchableOpacity } from 'react-native';

import { useRouter } from 'expo-router';
import { ButtonIcon, Image, Text } from 'uikit';

interface ChatHeaderProps {}

const MOCK_USER = {
  firstName: 'Grace',
  profileImage: 'https://source.unsplash.com/featured/?woman',
};

const ChatHeader: React.FC<ChatHeaderProps> = ({}) => {
  const router = useRouter();
  return (
    <View className="flex-row items-center border-b border-gray-2 pb-1 -mt-3">
      <ButtonIcon
        icon="chevron-left"
        onPress={() => router.back()}
        size="small"
      />
      <Image
        source={{ uri: MOCK_USER.profileImage }}
        className="h-12 w-12 rounded-full ml-2 mr-4"
      />
      <View>
        <Text bold size="h4">
          {MOCK_USER.firstName}
        </Text>
      </View>
    </View>
  );
};

export default ChatHeader;
