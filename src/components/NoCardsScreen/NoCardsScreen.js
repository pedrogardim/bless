import React from 'react';
import { ScrollView, Image, RefreshControl } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getCards } from '@store/cardsSlice';

import useGetStyles from './useGetStyles';

const NoCardsScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const isLoading = useSelector(state => state.cards.cards.isLoading);
  const { styles } = useGetStyles();

  const navigateToSettings = () => navigation.navigate('Settings');

  const handleRefresh = () => {
    dispatch(getCards(appUser));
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
        source={require('@assets/images/undraw_online_dating.png')}
      />
      <Text variant="headlineMedium" style={styles.title}>
        {t('match.noOneHere')}
      </Text>
      <Text variant="bodyMedium" style={styles.text}>
        {t('match.tryDifferentSettings')}
      </Text>
      <Button
        mode="outlined"
        onPress={navigateToSettings}
        // style={styles.ctaButton}
        buttonColor="white"
      >
        {t('match.changePreferences')}
      </Button>
    </ScrollView>
  );
};

export default NoCardsScreen;
