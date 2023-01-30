import { View, TextInput } from 'react-native';
import { Text } from 'react-native-paper';

import styles from './styles';

const Input = ({
  label,
  multiline,
  value,
  onChange,
  placeholder,
  maxLength,
}) => (
  <View>
    <View style={styles.titleContainer}>
      <Text style={styles.title}>{label}</Text>
    </View>
    <View style={styles.inputContainer}>
      <TextInput
        style={[styles.text, multiline && { height: 'auto' }]}
        onChangeText={onChange}
        value={value}
        multiline={multiline}
        maxLength={maxLength}
        placeholder={placeholder}
        placeholderTextColor={styles.placeholderTextColor}
        underlineColorAndroid="transparent"
        autoCorrect={false}
        spellCheck={false}
      />
    </View>
  </View>
);

export default Input;
