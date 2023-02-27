import React from 'react';
import { View } from 'react-native';
import { Text, Avatar, IconButton, useTheme } from 'react-native-paper';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import moment from 'moment';
import 'moment/locale/es.js';
import 'moment/locale/pt.js';

import styles from './styles';

const _sentDate = lastMessage => {
  if (lastMessage?.createdAt) {
    return moment(new Date(lastMessage.createdAt)).fromNow();
  }
};

const ChatListItem = ({ item, onPress, onDelete }) => {
  const { colors } = useTheme();

  const renderRightActions = () => (
    <RectButton
      style={{
        ...styles.rightActionContainer,
        backgroundColor: colors.primary,
      }}
      onPress={onDelete}
    >
      <IconButton icon="delete" iconColor="white" />
    </RectButton>
  );

  const truncateMessage = (message, truncateChars = 25) => {
    message = message?.replace(/\n/g, '');
    if (message?.length > truncateChars) {
      return message?.substring(0, truncateChars) + '...';
    }
    return message;
  };

  if (item && item.userData) {
    return (
      <GestureHandlerRootView style={styles.gestureView}>
        <Swipeable
          renderRightActions={renderRightActions}
          containerStyle={{ backgroundColor: colors.primary }}
        >
          <View style={styles.buttonContainer}>
            <RectButton onPress={onPress} style={styles.button}>
              <Avatar.Image
                size={50}
                source={{ uri: item.userData.profileImage }}
              />
              <View style={styles.buttonDetails}>
                <Text variant="titleMedium" style={styles.title}>
                  {item.userData.name}
                </Text>
                <Text variant="bodyMedium">
                  {truncateMessage(item.lastMessage?.text)}
                </Text>
              </View>
              <Text variant="bodySmall">{_sentDate(item.lastMessage)}</Text>
            </RectButton>
          </View>
        </Swipeable>
      </GestureHandlerRootView>
    );
  } else {
    return null;
  }
};

export default ChatListItem;
