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
        source={require('../../../../assets/lotties/binoculus.json')}
      />
      <Text variant="headlineMedium" style={styles.title}>
        Ninguém mais por aqui!
      </Text>
      <Text variant="bodyMedium" style={styles.text}>
        Experimente preferências diferentes, ou espere algum cristão mais perto
        de você se juntar ao Bless!
      </Text>
    </View>
  );
};

export default NoCardsScreen;
