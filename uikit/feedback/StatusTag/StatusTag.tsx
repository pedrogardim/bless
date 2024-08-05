import React from 'react';
import { View } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import { type MaterialIconType } from '../../foundation/Icon/Icon';
import classnames from 'classnames';

export interface TagProps {
  size?: 'small' | 'medium';
  status?: 'primary' | 'neutral' | 'success' | 'warning' | 'danger';
  iconName?: MaterialIconType;
  label: string | number;
  style?: object[];
  className?: string;
}
const StatusTag: React.FC<TagProps> = ({
  size = 'small',
  iconName,
  status = 'neutral',
  label,
  style
}) => {
  const sizeContainerStyle = {
    small: 'px-2 h-6',
    medium: ' py-1 px-2'
  }[size];

  const sizeTextStyle = {
    small: 'text-h6',
    medium: 'font-sans-bold text-h4'
  }[size];

  const statusContainerStyle = {
    primary: 'bg-primary-dark-2',
    neutral: 'bg-gray-1',
    success: 'bg-success-dark',
    warning: 'bg-warning-dark',
    danger: 'bg-danger-dark'
  }[status];

  const statusTextStyle = {
    primary: 'text-primary',
    neutral: 'text-gray-5',
    success: 'text-success-light',
    warning: 'text-warning-light',
    danger: 'text-danger-light'
  }[status];

  const sizeIconStyle = {
    small: 'text-h4',
    medium: 'text-h3'
  }[size];

  return (
    <View
      style={style}
      className={classnames(
        'flex-row justify-between self-start items-center',
        'rounded-lg',
        statusContainerStyle,
        sizeContainerStyle
      )}
    >
      {iconName && (
        <Icon
          name={iconName}
          className={classnames(sizeIconStyle, statusTextStyle, 'mr-1')}
        />
      )}
      <Text className={classnames(sizeTextStyle, statusTextStyle)}>
        {label}
      </Text>
    </View>
  );
};

export default StatusTag;
