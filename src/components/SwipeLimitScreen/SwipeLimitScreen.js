import React from 'react';
import { ScrollView, Image, RefreshControl } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getCards } from '@store/cardsSlice';
import { openPayWallModalModal } from '@store/appStatusSlice';
import useGetStyles from './useGetStyles';

const SwipeLimitScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const isLoading = useSelector(state => state.cards.cards.isLoading);
  const { styles } = useGetStyles();

  const handleRefresh = () => dispatch(getCards(appUser));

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
        source={require('@assets/images/undraw_fast_loading.png')}
      />
      {/* <LimitReached style={styles.animation} /> */}
      <Text variant="headlineMedium" style={styles.title}>
        {t('match.dailyLimit')}
      </Text>
      <Text variant="bodyMedium" style={styles.text}>
        {t('match.freePlanLimit')}
      </Text>
      <Text variant="bodyMedium" style={styles.marginText}>
        {t('match.comeBackTomorrow')}
      </Text>
      <Button
        mode="contained"
        onPress={() => dispatch(openPayWallModalModal())}
      >
        {t('subscription.upgradeToBlessGold')}
      </Button>
    </ScrollView>
  );
};

export default SwipeLimitScreen;
