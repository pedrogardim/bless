import React from 'react';
import { View, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';

import LottieView from 'lottie-react-native';

import styles from './styles';

const NoCardsScreen = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      {/* <LottieView
        // ref={animation}
        autoPlay
        speed={1}
        style={styles.animation}
        source={require('../../../../assets/lotties/alone.json')}
      /> */}
      <Image
        style={styles.animation}
        source={require('../../../../assets/alone.png')}
      />
      <Text variant="bodyMedium" style={styles.text}>
        {t('chat.peopleYouMatchWillAppearHere')}
      </Text>
    </View>
  );
};

export default NoCardsScreen;
