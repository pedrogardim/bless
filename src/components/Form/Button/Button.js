import { View, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';

const Button = ({ text, label, onPress, textColor }) => (
  <View>
    <View style={styles.titleContainer}>
      <Text style={{ ...styles.title, color: textColor ? textColor : '' }}>
        {label}
      </Text>
    </View>
    <TouchableOpacity
      style={styles.buttonContainer}
      onPress={onPress}
    >
      <Text
        style={styles.text}
        numberOfLines={3}
        ellipsizeMode="tail"
      >
        {text}
      </Text>
      <Icon
        size={32}
        name="chevron-right"
        styles={styles.icon}
      />
    </TouchableOpacity>
  </View>
);

export default Button;
