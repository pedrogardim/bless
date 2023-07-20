import React from 'react';
import { View } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import classNames from 'classnames';

export interface BadgeCounterProps {
  variant: 'success' | 'warning' | 'danger';
  label: string;
  style?: object[];
  className?: string;
}
const BadgeCounter: React.FC<BadgeCounterProps> = ({
  variant,
  label,
  style
}) => {
  const bgColors = {
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger'
  };

  const textColors = {
    success: 'text-background',
    warning: 'text-background',
    danger: 'text-white'
  };

  return (
    <View
      style={style}
      className={classNames(
        'self-start px-[5px] rounded-lg',
        bgColors[variant]
      )}
    >
      <Text
        size="h7"
        className={classNames('font-sans-bold', textColors[variant])}
      >
        {label}
      </Text>
    </View>
  );
};

export default BadgeCounter;
