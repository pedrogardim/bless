import React from 'react';
import { View, Switch as NativeSwitch } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

import styles from './styles';

type SwitchProps = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

const Switch = ({ label, value, onChange }: SwitchProps) => {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text>{label}</Text>
      <NativeSwitch
        trackColor={{ true: colors.primaryContainer, false: '#E8E9E9' }}
        thumbColor={colors.primary}
        value={value}
        onValueChange={onChange}
        // style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
      />
    </View>
  );
};

export default Switch;
