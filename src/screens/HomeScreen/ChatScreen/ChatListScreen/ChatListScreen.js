import React, { useEffect } from 'react';
import { SafeAreaView, FlatList, Alert } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { deleteMatch, loadMatches } from '@store/matchesSlice';
import { NoMatchesScreen } from '@components';

import ChatListItem from '../ChatListItem/ChatListItem';

import styles from './styles';

const ChatListScreen = ({ mainNavigation }) => {
  const { appUser } = useSelector(state => state.appUser);
  const { matches } = useSelector(state => state.matches);
  const { t } = useTranslation();

  const dispatch = useDispatch();

  const openChat = match =>
    mainNavigation.navigate('Chat', { matchId: match._id });

  const deleteChat = match => {
    dispatch(deleteMatch(match));
  };

  const openDeleteAlert = item => {
    Alert.alert(
      `${t('match.removeConnectionWith')} ${item.userData.name}?`,
      t('match.cantConnectAgain'),
      [
        { text: t('ui.cancel'), style: 'cancel' },

        {
          text: t('ui.delete'),
          onPress: () => deleteChat(item),
          style: 'destructive',
        },
      ],
    );
  };

  const renderItem = ({ item }) => (
    <ChatListItem
      onPress={() => openChat(item)}
      onDelete={() => openDeleteAlert(item)}
      item={item}
    />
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
      <FlatList
        style={styles.chatsList}
        data={matches}
        renderItem={renderItem}
        keyExtractor={item => item._id}
        onRefresh={() => dispatch(loadMatches(appUser._id))}
        refreshing={false}
        // ListHeaderComponent={
        //   <Text variant="headlineSmall" style={styles.headerTitle}>
        //     {t('chat.myConections')}
        //   </Text>
        // }
        // TODO: load more functionality
        // ticket BL-70 - https://virtualcase.atlassian.net/browse/BL-70
        // onEndReached={onListEndReached}
        // onEndReachedThreshold={0.3}
      />
    </SafeAreaView>
  );
};

export default ChatListScreen;
