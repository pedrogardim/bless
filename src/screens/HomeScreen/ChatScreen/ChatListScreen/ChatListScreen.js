import React, { useEffect } from 'react';
import { SafeAreaView, FlatList } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';

import { loadMatches } from '@store/matchesSlice';
import { NoMatchesScreen } from '@ui/components';

import ChatListItem from '../ChatListItem/ChatListItem';

const ChatListScreen = ({ mainNavigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { matches } = useSelector(state => state.matches);
  const dispatch = useDispatch();

  const openChat = item =>
    mainNavigation.navigate('Chat', { matchId: item._id });

  const renderItem = ({ item }) => (
    <ChatListItem onPress={() => openChat(item)} item={item} />
  );

  useEffect(() => {
    dispatch(loadMatches(appUser._id));
  }, [appUser, dispatch]);

  if (matches?.length === 0) {
    return <NoMatchesScreen />;
  }

  return (
    <SafeAreaView>
      <FlatList
        style={{ height: '100%' }}
        data={matches}
        renderItem={renderItem}
        keyExtractor={item => item._id}
        onRefresh={() => dispatch(loadMatches(appUser._id))}
        refreshing={false}
        // TODO: load more functionality
        // ticket BL-70 - https://virtualcase.atlassian.net/browse/BL-70
        // onEndReached={onListEndReached}
        // onEndReachedThreshold={0.3}
      />
    </SafeAreaView>
  );
};

export default ChatListScreen;
