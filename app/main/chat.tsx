import React from 'react';
import { View } from 'react-native';
import { Text } from 'uikit';
import { NoResults } from 'components';

export default function Login() {
  return (
    <View className="flex-1">
      <Text size="h3" bold>
        Chat
      </Text>
      <NoResults variant="chats" />
    </View>
  );
}
