import React from 'react';
import { View } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import { Circle } from 'react-native-progress';

import styles from './styles';

interface SpinnerProps {
  label?: string;
}

const Spinner = ({ label }: SpinnerProps) => {
  const { colors } = useTheme();
  return (
    <>
      <View style={styles.progressContainer}>
        <Circle
          indeterminate
          size={64}
          color={colors.primary}
          borderWidth={4}
        />
        {label && (
          <Text variant="bodyLarge" style={styles.spinnerText}>
            {label}
          </Text>
        )}
      </View>
    </>
  );
};

export default Spinner;
