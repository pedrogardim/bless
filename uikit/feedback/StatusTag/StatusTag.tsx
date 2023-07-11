import React from 'react';
import { View } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import classNames from 'classnames';

export interface StatusTagProps {
  variant: 'affinity' | 'distance';
  label: string | number;
  style?: object[];
  className?: string;
}
const StatusTag: React.FC<StatusTagProps> = ({ variant, label, style }) => {
  const iconList = {
    affinity: 'set-center',
    distance: 'map-marker',
  };

  return (
    <View
      style={style}
      className={classNames(
        'flex-row justify-between self-start',
        'bg-primary-dark-2  rounded-lg',
        'py-1 px-2',
      )}
    >
      <Icon name={iconList[variant]} className="text-primary mr-1" />
      <Text size="h4" className="text-primary font-sans-bold">
        {label}
      </Text>
    </View>
  );
};

export default StatusTag;
