import React, { useRef } from 'react';
import { TouchableWithoutFeedback, Animated, Easing } from 'react-native';
import { Text } from 'react-native-paper';

// @ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';

interface SwipeScreenButtonProps {
  onPress: () => void;
  icon?: string;
  color: string;
  disabled?: boolean;
  size?: number;
  intensity?: number;
  text?: string | null;
  blocked?: boolean;
}

const SwipeScreenButton = ({
  onPress,
  icon,
  color,
  disabled,
  size = 64,
  intensity = 0,
  text,
  blocked,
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

  const getBgOpacity = (value: Animated.Value) => {
    const scale = value.interpolate({
      inputRange: [0, 0.5, 0.7, 1],
      outputRange: [0, 0.5, 0.7, 0].map(v => v + (intensity as number) * 0.8),
    });
    return {
      opacity: scale,
    };
  };

  return (
    <TouchableWithoutFeedback
      onPress={handlePress}
      disabled={disabled || blocked}
    >
      <Animated.View
        style={[
          styles.buttonContainer,
          getButtonStyle(scaleValue.current),
          { borderColor: disabled ? 'darkgray' : color, width: size },
          !!text && { borderWidth: 0 },
        ]}
      >
        <Animated.View
          style={{
            ...styles.buttonBackground,
            backgroundColor: color,
            ...getBgOpacity(scaleValue.current),
          }}
        />
        {text ? (
          <Text
            style={{
              color: intensity === 1 ? 'black' : disabled ? 'darkgray' : color,
              fontSize: size / 3,
            }}
          >
            {text}
          </Text>
        ) : (
          <Icon
            name={icon}
            color={intensity === 1 ? 'black' : disabled ? 'darkgray' : color}
            size={size / 2}
          />
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default SwipeScreenButton;
