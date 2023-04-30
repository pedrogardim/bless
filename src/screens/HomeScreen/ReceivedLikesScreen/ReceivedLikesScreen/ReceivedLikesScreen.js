import React, { useEffect } from 'react';
import { SafeAreaView, FlatList, View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { openPayWallModalModal } from '@store/appStatusSlice';

import {
  loadReceivedLikes,
  setUserDetails,
  loadUserDetais,
} from '@store/relationsSlice';

import { loadMatches } from '@store/matchesSlice';

import ReceivedLikeItem from '../ReceivedLikeItem/ReceivedLikeItem';

import { Spinner, UserDetailsModal, NoReceivedLikesScreen } from '@components';

import styles from './styles';

const ReceivedLikesScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { receivedLikes, isLoading, userDetails } = useSelector(
    state => state.relations,
  );
  const { matches, isLoading: isMatchesLoading } = useSelector(
    state => state.matches,
  );

  const handleSelectUser = async id => {
    dispatch(loadUserDetais(id));
  };

  const renderItem = ({ item }) => (
    <ReceivedLikeItem data={item} handleSelectUser={handleSelectUser} />
  );

  useEffect(() => {
    if (appUser._id) {
      dispatch(loadMatches(appUser._id));
    }
  }, [appUser, dispatch]);

  useEffect(() => {
    if (appUser._id && !isMatchesLoading) {
      dispatch(loadReceivedLikes(appUser._id, matches));
    }
  }, [appUser, dispatch, matches, isMatchesLoading]);

  if (isLoading) {
    return <Spinner />;
  }

  if (receivedLikes?.length === 0) {
    return <NoReceivedLikesScreen />;
  }

  const freeUserHeader = (
    <View style={styles.freeBanner}>
      <Text variant="headlineSmall" style={styles.bannerTitle}>
        {receivedLikes.length > 1
          ? `${receivedLikes.length} ${t('receivedLikes.peopleLikeYou')}`
          : t('receivedLikes.personLikeYou')}
      </Text>
      <Text variant="bodyMedium" style={styles.freeBannerText}>
        {t('receivedLikes.freeBannerText')}
      </Text>
      <Button
        mode="contained"
        onPress={() => dispatch(openPayWallModalModal())}
      >
        {t('subscription.upgradeToBlessGold')}
      </Button>
    </View>
  );

  const goldUserHeader = (
    <View style={styles.freeBanner}>
      <Text variant="headlineSmall" style={styles.bannerTitle}>
        {receivedLikes.length > 1
          ? `${receivedLikes.length} ${t('receivedLikes.peopleLikeYou')}`
          : t('receivedLikes.personLikeYou')}
      </Text>
      <Text variant="bodyMedium" style={styles.goldBannerText}>
        {t('receivedLikes.goldBannerText')}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ListHeaderComponent={
          appUser.plan !== 'gold' ? freeUserHeader : goldUserHeader
        }
        style={styles.container}
        data={receivedLikes}
        renderItem={renderItem}
        keyExtractor={item => item._id}
        onRefresh={() => dispatch(loadReceivedLikes(appUser._id, matches))}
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

export default ReceivedLikesScreen;
