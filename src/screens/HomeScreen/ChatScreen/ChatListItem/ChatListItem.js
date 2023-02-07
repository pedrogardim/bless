import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text, Avatar } from 'react-native-paper';

import moment from 'moment';
import 'moment/locale/es.js';
import 'moment/locale/pt.js';

import styles from './styles';

const _sentDate = lastMessage => {
  if (lastMessage?.createdAt) {
    return moment(new Date(lastMessage.createdAt)).fromNow();
  }
};

const ChatListItem = ({ item, onPress }) => {
  if (item && item.userData) {
    return (
      <TouchableOpacity style={styles.container} onPress={onPress}>
        <>
          <Avatar.Image
            size={50}
            source={{ uri: item.userData.profileImage }}
          />
          <View style={styles.containerDetails}>
            <Text variant="titleMedium" style={styles.title}>
              {item.userData.name}
            </Text>
            <Text variant="bodyMedium">{item.lastMessage?.text}</Text>
          </View>
          <Text variant="bodySmall">{_sentDate(item.lastMessage)}</Text>
        </>
      </TouchableOpacity>
    );
  } else {
    return null;
  }
};

export default ChatListItem;
