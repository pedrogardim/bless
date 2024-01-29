import React from 'react';
import { View } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import classnames from 'classnames';

export interface StatusTagProps {
  variant:
    | 'affinity'
    | 'distance'
    | 'posts'
    | 'connections'
    | 'church'
    | 'default';
  label: string | number;
  style?: object[];
  className?: string;
}
const StatusTag: React.FC<StatusTagProps> = ({ variant, label, style }) => {
  const icon = {
    affinity: 'set-center',
    distance: 'map-marker',
    posts: 'image-plus',
    connections: 'link',
    church: 'church',
    default: 'link'
  }[variant];

  const containerStyle = {
    affinity: 'bg-primary-dark-2 py-1 px-2',
    distance: 'bg-primary-dark-2 py-1 px-2',
    posts: 'bg-gray-1 px-2 h-6',
    connections: 'bg-gray-1 px-2 h-6',
    church: 'bg-primary-dark-2 px-2 h-6',
    default: 'bg-gray-1 px-2 h-6'
  }[variant];

  const textStyle = {
    affinity: 'text-primary font-sans-bold text-h4',
    distance: 'text-primary font-sans-bold text-h4',
    posts: 'text-gray-3 text-h6',
    connections: 'text-gray-3 text-h6',
    church: 'text-primary text-h6',
    default: 'text-gray-3 text-h6'
  }[variant];

  const iconStyle = {
    affinity: 'text-primary text-h3 mr-1',
    distance: 'text-primary text-h3 mr-1',
    posts: 'text-gray-3 text-h4 mr-1',
    connections: 'text-gray-3 text-h4 mr-1',
    church: 'text-primary text-h5 mr-1',
    default: 'none'
  }[variant];

  return (
    <View
      style={style}
      className={classnames(
        'flex-row justify-between self-start items-center',
        'rounded-lg',
        containerStyle
      )}
    >
      {variant !== 'default' && (
        <Icon name={icon} className={classnames(iconStyle, 'mr-1')} />
      )}
      <Text className={textStyle}>{label}</Text>
    </View>
  );
};

export default StatusTag;
