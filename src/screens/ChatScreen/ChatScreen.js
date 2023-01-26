import React from 'react';

import { View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useTheme } from 'react-native-paper';

import styles from './styles';

export default function ChatScreen() {
  const theme = useTheme();
  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: theme.colors.background,
      }}
    >
      <Text variant="titleLarge">ChatScreen</Text>
      <Button
        icon="camera"
        mode="contained"
        onPress={() => {
          console.log('presseed');
        }}
      >
        Button
      </Button>
    </View>
  );
}
