import React from 'react';
import { getLocales } from 'expo-localization';
import { View } from 'react-native';
import { Text, List, Avatar, Button } from 'react-native-paper';

import { useTranslation } from 'react-i18next';

import moment from 'moment';
import 'moment/locale/es.js';
import 'moment/locale/pt.js';

import styles from './styles';

const _sentDate = lastMessage => {
  if (lastMessage.createdAt) {
    return moment(lastMessage.createdAt).fromNow();
  }
};

const ChatListItem = ({ item }) => {
  moment.locale(getLocales()[0].languageCode);
  if (item && item.userData) {
    return (
      <View style={styles.container} onPress={() => {}}>
        <Avatar.Image size={50} source={{ uri: item.userData.image }} />
        <View style={styles.containerDetails}>
          <Text variant="titleMedium" style={styles.title}>
            {`${item.userData.first_name} ${item.userData.last_name}`}
          </Text>
          <Text variant="bodyMedium">{item.lastMessage?.text}</Text>
        </View>
        <Text variant="bodySmall">{_sentDate(item.lastMessage)}</Text>
      </View>
    );
  } else {
    return null;
  }
};

export default ChatListItem;
