import React, { useEffect } from 'react';
import { SafeAreaView, FlatList, View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { openPayWallModalModal } from '@store/appStatusSlice';
import { loadMatches } from '@store/matchesSlice';

import {
  loadSwipeHistory,
  setUserDetails,
  loadUserDetais,
} from '@store/relationsSlice';

import SwipeHistoryItem from '../SwipeHistoryItem/SwipeHistoryItem';

import { Spinner, UserDetailsModal, NoSwipeHistoryScreen } from '@components';

import styles from './styles';

const SwipeHistoryScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { matches, isLoading: isMatchesLoading } = useSelector(
    state => state.matches,
  );
  const { swipeHistory, isLoading, userDetails } = useSelector(
    state => state.relations,
  );

  const handleSelectUser = async id => {
    dispatch(loadUserDetais(id));
  };

  const renderItem = ({ item }) => (
    <SwipeHistoryItem data={item} handleSelectUser={handleSelectUser} />
  );

  useEffect(() => {
    if (appUser._id) {
      dispatch(loadMatches(appUser._id));
    }
  }, [appUser, dispatch]);

  useEffect(() => {
    if (appUser._id && !isMatchesLoading) {
      dispatch(loadSwipeHistory(appUser._id, matches));
    }
  }, [appUser, dispatch, matches, isMatchesLoading]);

  if (isLoading) {
    return <Spinner />;
  }

  if (swipeHistory?.length === 0) {
    return <NoSwipeHistoryScreen />;
  }

  const freeUserHeader = appUser.plan !== 'gold' && (
    <View style={styles.freeBanner}>
      <Text variant="headlineMedium" style={styles.freeBannerText}>
        {t('swipeHistory.changedYoutMind')}
      </Text>
      <Text variant="titleMedium" style={styles.freeBannerText}>
        {t('swipeHistory.freeBannerText')}
      </Text>
      <Button
        mode="contained"
        onPress={() => dispatch(openPayWallModalModal())}
      >
        {t('subscription.upgradeToBlessGold')}
      </Button>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ListHeaderComponent={freeUserHeader}
        style={styles.container}
        data={swipeHistory}
        renderItem={renderItem}
        keyExtractor={item => item._id}
        onRefresh={() => dispatch(loadSwipeHistory(appUser._id, matches))}
        refreshing={isLoading}
        numColumns={3}
      />
      {userDetails && (
        <UserDetailsModal
          isVisible={!!userDetails}
          user={userDetails}
          onClose={() => dispatch(setUserDetails(null))}
          onReported={() => {}}
        />
      )}
    </SafeAreaView>
  );
};

export default SwipeHistoryScreen;
