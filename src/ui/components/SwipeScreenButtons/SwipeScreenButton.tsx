import React, { useRef } from 'react';
import { TouchableWithoutFeedback, Animated, Easing } from 'react-native';

// @ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';

interface SwipeScreenButtonProps {
  onPress: () => void;
  icon: string;
  color: string;
  disabled?: boolean;
  size?: number;
}

const SwipeScreenButton = ({
  onPress,
  icon,
  color,
  disabled,
  size = 33,
}: SwipeScreenButtonProps) => {
  const scaleValue = useRef(new Animated.Value(0));

  const animParams: any = {
    toValue: 1,
    duration: 300,
    easing: Easing.in,
    useNativeDriver: true,
  };

  const handlePress = () => {
    scaleValue.current.setValue(0);
    Animated.timing(scaleValue.current, animParams).start();
    onPress();
  };
  const getButtonStyle = (value: Animated.Value) => {
    const scale = value.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.7, 1],
    });
    return {
      transform: [{ scale }],
    };
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress} disabled={disabled}>
      <Animated.View
        style={[styles.button_container, getButtonStyle(scaleValue.current)]}
      >
        <Icon name={icon} color={disabled ? 'darkgray' : color} size={size} />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default SwipeScreenButton;
