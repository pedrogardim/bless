import React, { useEffect } from 'react';
import { SafeAreaView, FlatList } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { loadMatches } from '@store/matchesSlice';
import { NoMatchesScreen } from '@ui/components';

import ChatListItem from '../ChatListItem/ChatListItem';

import styles from './styles';

const ChatListScreen = ({ mainNavigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { matches } = useSelector(state => state.matches);
  const { t } = useTranslation();

  const dispatch = useDispatch();

  const openChat = item => {
    mainNavigation.navigate('Chat', { matchId: item._id });
  };
  const renderItem = ({ item }) => (
    <ChatListItem onPress={() => openChat(item)} item={item} />
  );

  useEffect(() => {
    if (appUser._id) {
      dispatch(loadMatches(appUser._id));
    }
  }, [appUser, dispatch]);

  if (matches?.length === 0) {
    return <NoMatchesScreen />;
  }

  return (
    <SafeAreaView>
      <Text variant="headlineSmall" style={styles.headerTitle}>
        {t('chat.myConections')}
      </Text>
      <FlatList
        style={styles.chatsList}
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
