import React from 'react';
import { View, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import styles from './styles';

const NoCardsScreen = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Image
        style={styles.animation}
        source={require('../../../../assets/images/looking.png')}
      />
      <Text variant="headlineMedium" style={styles.title}>
        {t('match.noOneHere')}
      </Text>
      <Text variant="bodyMedium" style={styles.text}>
        {t('match.tryDifferentSettings')}
      </Text>
    </View>
  );
};

export default NoCardsScreen;
