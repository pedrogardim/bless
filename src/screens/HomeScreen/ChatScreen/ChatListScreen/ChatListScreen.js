import React from 'react';
import { SafeAreaView, FlatList } from 'react-native';
import { Text } from 'react-native-paper';
import { useGetMatchesByUserIdQuery } from '../../../../store/matchApi';

import ChatListItem from '../ChatListItem/ChatListItem';

const ChatListScreen = ({ mainNavigation }) => {
  const { data: matches, isLoading } = useGetMatchesByUserIdQuery(
    '5cd2c4ac316e120af4d5f2c0',
  );
  const openChat = () => mainNavigation.navigate('Chat');

  const renderItem = ({ item }) => (
    <ChatListItem onPress={() => openChat()} item={item} />
  );

  if (isLoading) {
    return <Text>Loading</Text>;
  }

  if (!matches) {
    return <Text>No matches :(</Text>;
  }

  return (
    <SafeAreaView>
      <FlatList
        style={{ height: '100%' }}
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
