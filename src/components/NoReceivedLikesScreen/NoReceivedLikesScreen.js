import React from 'react';
import { ScrollView, Image, RefreshControl } from 'react-native';
import { Text } from 'react-native-paper';

import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { loadMatches } from '@store/matchesSlice';

import useGetStyles from './useGetStyles';

const NoReceivedLikesScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const isLoading = useSelector(state => state.matches.isLoading);
  const { styles } = useGetStyles();

  const handleRefresh = () => {
    dispatch(loadMatches(appUser._id));
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
      }
    >
      <Image
        style={styles.animation}
        source={require('@assets/images/undraw_hooked.png')}
      />
      <Text variant="bodyMedium" style={styles.text}>
        {t('receivedLikes.peopleWhoLikeYouWillAppearHere')}
      </Text>
    </ScrollView>
  );
};

export default NoReceivedLikesScreen;
