import React, { useState } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import classNames from 'classnames';
import Text from '../../foundation/Text/Text';
import LiquidProgress from './LiquidProgress';
import { theme } from '../../../tailwind.config';

export interface EnergyCircleProps {
  value: number;
  style?: object[];
  className?: string;
}

type Status = 'success' | 'warning' | 'danger';

const EnergyCircle: React.FC<EnergyCircleProps> = ({ value, style }) => {
  const [size, setSize] = useState(0);
  let status: Status = 'success';
  if (value <= 50) {
    status = 'warning';
  }
  if (value <= 20) {
    status = 'danger';
  }

  const onViewLayout = (event: LayoutChangeEvent) =>
    setSize(event.nativeEvent.layout.width);

  return (
    <View
      className={classNames(
        'items-center justify-center',
        'self-center',
        'w-full',
        'aspect-square',
      )}
      style={style}
      onLayout={onViewLayout}
    >
      <LiquidProgress
        frontWaveColor={theme.colors[status].DEFAULT}
        backWaveColor={theme.colors[status].dark}
        fill={value / 100}
        size={size}
      />
      <View
        className={classNames(
          'absolute self-center flex-row w-full justify-center',
        )}
      >
        <Text
          size="h1"
          bold
          className={classNames(
            'text-center',
            status === 'warning' && 'text-background',
          )}
        >
          {value}%
        </Text>
      </View>
    </View>
  );
};

export default EnergyCircle;
