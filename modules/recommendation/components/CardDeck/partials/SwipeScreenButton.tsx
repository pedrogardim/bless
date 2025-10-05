import classNames from 'classnames';
import React, { useRef } from 'react';
import { TouchableWithoutFeedback, Animated, Easing, View } from 'react-native';

// @ts-expect-error icon
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { hexToRgb } from 'utils/swipeUtils';

export interface SwipeScreenButtonProps {
  onPress: () => void;
  icon: string;
  color: string;
  disabled?: boolean;
  size?: number;
  intensity?: number;
  variant?: 'filled' | 'outlined';
}

const SwipeScreenButton = ({
  onPress,
  icon,
  color,
  disabled,
  size = 40,
  variant = 'outlined',
  intensity
}: SwipeScreenButtonProps) => {
  const scaleValue = useRef(new Animated.Value(0));

  const animParams: any = {
    toValue: 1,
    duration: 300,
    easing: Easing.in,
    useNativeDriver: true
  };

  const handlePress = () => {
    scaleValue.current.setValue(0);
    Animated.timing(scaleValue.current, animParams).start();
    onPress();
  };
  const getButtonStyle = (value: Animated.Value) => {
    const scale = value.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.7, 1]
    });
    return {
      transform: [{ scale }]
    };
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress} disabled={disabled}>
      <Animated.View
        className={classNames(
          `flex-row items-center justify-center rounded-full`,
          variant === 'outlined' && 'border'
        )}
        style={[{ borderColor: color }, getButtonStyle(scaleValue.current)]}
      >
        <View
          className="absolute w-full h-full rounded-full"
          style={{
            backgroundColor:
              variant === 'filled'
                ? 'white'
                : hexToRgb(color, (intensity as number) * 0.8)
          }}
        />
        <Icon
          className="p-3"
          name={icon}
          color={intensity === 1 ? 'white' : disabled ? 'darkgray' : color}
          size={size}
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default SwipeScreenButton;
