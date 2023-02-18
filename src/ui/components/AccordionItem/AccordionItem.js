import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';
import { Text } from 'react-native-paper';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from 'react-native-paper';

import styles from './styles';

const AccordionItem = ({ children, title, secondaryText, open, onPress }) => {
  const { colors } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  const rotateZ = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const childHeight = 240;

  useEffect(() => {
    const expand = () => {
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    };

    const shrink = () => {
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    };

    open ? expand() : shrink();
  }, [open, animatedValue]);

  return (
    <View>
      <TouchableOpacity style={styles.accordionItem} onPress={onPress}>
        <Text style={styles.accordionTitleText}>{title}</Text>
        <Text
          style={[styles.accordionItemSecondaryText, { color: colors.primary }]}
          numberOfLines={1}
        >
          {secondaryText}
        </Text>
        <Animated.View
          style={[styles.accordionItemIcon, { transform: [{ rotateZ }] }]}
        >
          <Icon name="chevron-down" size={24} color="gray" />
        </Animated.View>
      </TouchableOpacity>
      <Animated.View
        style={[
          styles.accordionItemContent,
          { height: Animated.multiply(animatedValue, childHeight) },
        ]}
      >
        {children}
      </Animated.View>
    </View>
  );
};

// AccordionItem.propTypes = {
//   title: PropTypes.string,
//   secondaryText: PropTypes.string,
//   open: PropTypes.bool,
//   onPress: PropTypes.func,
// };

export default AccordionItem;
