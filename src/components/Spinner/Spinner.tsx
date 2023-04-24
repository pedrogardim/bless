import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import { Circle } from 'react-native-progress';

import styles from './styles';

interface SpinnerProps {
  label?: string;
  style?: ViewStyle;
  size?: number;
  color?: string;
  thickness?: number;
}

const Spinner = ({
  label,
  style,
  size = 64,
  color,
  thickness = 4,
}: SpinnerProps) => {
  const { colors } = useTheme();
  return (
    <>
      <View style={{ ...styles.progressContainer, ...style }}>
        <Circle
          indeterminate
          size={size}
          color={color || colors.primary}
          borderWidth={thickness}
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
