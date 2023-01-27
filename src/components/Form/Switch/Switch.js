import { View, Switch as NativeSwitch } from 'react-native';
import { Text } from 'react-native-paper';

import styles from './styles';

const Switch = ({ label, value, onChange }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{label}</Text>
    <NativeSwitch
      value={value}
      onValueChange={onChange}
      //   style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
    />
  </View>
);

export default Switch;
