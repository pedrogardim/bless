import React from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';
import styles from './styles';

import LottieView from 'lottie-react-native';

const NoCardsScreen = () => {
  return (
    <View style={styles.container}>
      <LottieView
        // ref={animation}
        autoPlay
        speed={1}
        style={styles.animation}
        source={require('../../../../assets/lotties/alone.json')}
      />
      <Text variant="bodyMedium" style={styles.text}>
        As pessoas com quem você conectar aparecerão aqui!
      </Text>
    </View>
  );
};

export default NoCardsScreen;
