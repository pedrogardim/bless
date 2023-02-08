import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import styles from './styles';

const Tag = ({ label, selected, onPress }) => {
  const { colors } = useTheme();
  return (
    <TouchableOpacity onPress={onPress && onPress} disabled={!onPress}>
      <View
        style={[
          styles.tagContainer,
          selected && { backgroundColor: colors.primary, opacity: 0.85 },
        ]}
      >
        <Text style={[styles.tagText, selected && { color: 'white' }]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// Tag.propTypes = {
//   label: PropTypes.string.isRequired,
//   selected: PropTypes.bool,
//   onPress: PropTypes.func,
// };

export default Tag;
