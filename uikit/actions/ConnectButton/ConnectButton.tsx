import React from 'react';
import { TouchableOpacity } from 'react-native';
import Icon, { MaterialIconType } from '../../foundation/Icon/Icon';

import classNames from 'classnames';

export interface ConnectButtonProps {
  type: 'like' | 'dislike' | 'instant';
  size?: 'large' | 'medium' | 'small';
  disabled?: boolean;
  onPress: () => void;
  style?: object[];
  className?: string;
}

const ConnectButton: React.FC<ConnectButtonProps> = ({
  type = 'like',
  size = 'medium',
  disabled,
  onPress = () => {},
  style
}) => {
  const sizeStyling = {
    small: {
      container: 'h-[45] w-[45]',
      icon: 'text-[20px]'
    },
    medium: {
      container: 'h-[78] w-[78]',
      icon: 'text-[30px]'
    },
    large: {
      container: 'h-[99] w-[99]',
      icon: 'text-[38px]'
    }
  }[size];

  const colorStyling = {
    like: {
      container: 'bg-primary',
      icon: 'text-white'
    },
    dislike: {
      container: 'bg-white',
      icon: 'text-danger'
    },
    instant: {
      container: 'bg-white',
      icon: 'text-success'
    }
  }[type];

  const icon: MaterialIconType = {
    like: 'heart' as MaterialIconType,
    dislike: 'close-thick' as MaterialIconType,
    instant: 'lightning-bolt' as MaterialIconType
  }[type];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={classNames(
        sizeStyling.container,
        colorStyling.container,
        'rounded-full',
        'flex',
        'flex-row',
        'justify-center',
        'items-center',
        disabled && 'opacity-30'
      )}
      style={style}
    >
      <Icon
        name={icon}
        className={classNames(colorStyling.icon, sizeStyling.icon)}
      />
    </TouchableOpacity>
  );
};

export default ConnectButton;
