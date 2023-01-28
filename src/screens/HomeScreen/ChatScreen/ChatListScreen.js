import React from 'react';
import { SafeAreaView, FlatList } from 'react-native';
import { Text, List, Avatar, Button } from 'react-native-paper';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import { useGetMatchesByUserIdQuery } from '../../../store/matchApi';

import ChatListItem from './ChatListItem/ChatListItem';
import getStyles from '@ui/Styles';

import mockData from './mockData';

const ChatListScreen = ({ mainNavigation }) => {
  const { data: matches, isLoading } = useGetMatchesByUserIdQuery(
    '5cd2c4ac316e120af4d5f2c0',
  );
  const styles = getStyles();

  const { t } = useTranslation();
  const theme = useTheme();
  const openChat = () => mainNavigation.navigate('Chat');

  const renderItem = ({ item }) => (
    <ChatListItem onPress={() => {}} item={item} />
  );

  if (isLoading) {
    return <Text>Loading</Text>;
  }

  if (!matches) {
    return <Text>No matches :(</Text>;
  }

  console.log(mockData);

  return (
    <SafeAreaView>
      <FlatList
        style={{ backgroundColor: '#fff' }}
        data={matches}
        renderItem={renderItem}
        keyExtractor={item => item._id}
        // TODO: pull-to-refresh functionality
        onRefresh={() => console.log('onRefresh')}
        refreshing={false}
        // onEndReached={onListEndReached}
        // onEndReachedThreshold={0.3}
      />
    </SafeAreaView>
  );
};

export default ChatListScreen;
