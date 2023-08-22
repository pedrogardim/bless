import React, { useRef, useEffect, useState } from 'react';
import { View, Animated, TouchableOpacity } from 'react-native';

import Text from '../../foundation/Text/Text';
import classNames from 'classnames';
import { Icon } from 'uikit/foundation';

export interface EnergyBarProps {
  value: number;
  rechargeAlert?: boolean;
  rechargeLabel?: string;
  onPress?: Function;
  style?: object[];
  className?: string;
}

type Status = 'success' | 'warning' | 'danger';
type Colors = { [key in Status]: string };

const EnergyBar: React.FC<EnergyBarProps> = ({
  value,
  rechargeAlert,
  rechargeLabel,
  style,
  onPress
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const flashingValue = useRef(new Animated.Value(1)).current;

  const [energyValue, setEnergyValue] = useState(value);

  const widthInterpolation = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp'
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
      useNativeDriver: false
    }).start();
  }, [animatedValue, value]);

  useEffect(() => {
    if (!rechargeAlert) return;
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(flashingValue, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false
        }),
        Animated.timing(flashingValue, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false
        }),
        Animated.timing(flashingValue, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false
        })
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [rechargeAlert]);

  let status: Status = 'success';
  if (value <= 50) status = 'warning';
  if (value <= 20) status = 'danger';

  const bgColors: Colors = {
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger'
  };

  const textColors: Colors = {
    success: 'text-background',
    warning: 'text-background',
    danger: 'text-gray3'
  };
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={style}
        className={classNames(
          'flex flex-row h-4 rounded-lg bg-warning items-center',
          'bg-gray-1',
          'w-full'
        )}
      >
        <Animated.View
          style={[{ width: widthInterpolation }]}
          className={classNames(
            'self-start px-[5px] rounded-lg transition-all',
            bgColors[status]
          )}
        >
          {value > 11 && (
            <>
              <Text
                size="h7"
                className={classNames(
                  'self-center font-sans-bold',
                  textColors[status]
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
                textColors[status]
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
              'self-center font-sans-bold ml-1 h-full',
              textColors[status]
            )}
          >
            {energyValue}%
          </Text>
        )}
        {rechargeAlert && (
          <Animated.View
            className="ml-2 pt-[1] h-full"
            style={{ opacity: flashingValue }}
          >
            <Text
              bold
              className={
                'my-auto self-center text-white h-full text-[9px] text-ellipsis'
              }
            >
              {rechargeLabel}
            </Text>
          </Animated.View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default EnergyBar;
