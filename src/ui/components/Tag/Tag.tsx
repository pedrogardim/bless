import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import styles from './styles';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface TagProps {
  label: string;
  selected: boolean;
  onPress?: () => void;
  icon: string;
  outlined: boolean;
  compact: boolean;
}

const Tag = ({
  label,
  selected,
  onPress,
  icon,
  outlined,
  compact,
}: TagProps) => {
  const { colors } = useTheme();
  return (
    <TouchableOpacity onPress={onPress && onPress} disabled={!onPress}>
      <View
        style={{
          ...styles.tagContainer,
          ...(selected && { backgroundColor: colors.primary, opacity: 0.85 }),
          ...(outlined && styles.oulinedContainer),
          ...(icon && styles.containerWithIcon),
          ...(compact && styles.compactContainer),
        }}
      >
        {icon && (
          <Icon name={icon} color="white" size={14} style={styles.icon} />
        )}
        <Text
          style={{
            ...styles.tagText,
            ...((selected || outlined) && styles.whiteText),
            ...(compact && styles.compactText),
          }}
        >
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default Tag;
