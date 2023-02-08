import React from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { Circle } from 'react-native-progress';

import styles from './styles';

const Spinner = () => {
  const { colors } = useTheme();
  return (
    <View style={styles.progressContainer}>
      <Circle indeterminate size={64} color={colors.primary} borderWidth={4} />
    </View>
  );
};

export default Spinner;
