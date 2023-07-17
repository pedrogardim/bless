import React, { useRef, useEffect, useState } from 'react';
import { View, Animated, TouchableOpacity } from 'react-native';

import Text from '../../foundation/Text/Text';
import classNames from 'classnames';

export interface EnergyBarProps {
  value: number;
  onPress?: Function;
  style?: object[];
  className?: string;
}

type Status = 'success' | 'warning' | 'danger';
type Colors = { [key in Status]: string };

const EnergyBar: React.FC<EnergyBarProps> = ({ value, style, onPress }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [energyValue, setEnergyValue] = useState(value);

  const widthInterpolation = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    animatedValue.addListener(({ value }) => setEnergyValue(Math.floor(value)));
    return () => {
      animatedValue.removeAllListeners();
    };
  }, []);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value,
      duration: 1000, // Animation duration in milliseconds
      useNativeDriver: false,
    }).start();
  }, [animatedValue, value]);

  let status: Status = 'success';
  if (value <= 50) status = 'warning';
  if (value <= 20) status = 'danger';

  const bgColors: Colors = {
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
  };

  const textColors: Colors = {
    success: 'text-background',
    warning: 'text-background',
    danger: 'text-gray3',
  };
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={style}
        className={classNames(
          'flex flex-row h-4 rounded-lg bg-warning',
          'bg-gray-1',
          'w-full',
        )}
      >
        <Animated.View
          style={{ width: widthInterpolation }}
          className={classNames(
            'self-start px-[5px] rounded-lg transition-all',
            bgColors[status],
          )}
        >
          {value > 11 && (
            <>
              <Text
                size="h7"
                className={classNames(
                  'self-center font-sans-bold',
                  textColors[status],
                )}
              >
                {energyValue}%
              </Text>
            </>
          )}
          {value <= 11 && (
            <Text
              size="h7"
              className={classNames(
                'self-center font-sans-bold h-4',
                textColors[status],
              )}
            >
              &nbsp;
            </Text>
          )}
        </Animated.View>
        {value <= 11 && (
          <Text
            size="h7"
            className={classNames(
              'self-center font-sans-bold ml-1 mb-1',
              textColors[status],
            )}
          >
            {energyValue}%
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default EnergyBar;
