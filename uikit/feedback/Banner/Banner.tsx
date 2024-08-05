import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '../../foundation/Text/Text';
import Icon, { MaterialIconType } from '../../foundation/Icon/Icon';
import classNames from 'classnames';

type Status = 'success' | 'warning' | 'danger';
type Colors = { [key in Status]: string };
type Icons = { [key in Status]: MaterialIconType };

export interface BannerProps {
  variant: Status;
  title: string;
  text: string;
  onClose?: VoidFunction;
  closeable?: boolean;
  style?: object[];
  className?: string;
}

const Banner: React.FC<BannerProps> = ({
  variant,
  title,
  text,
  style,
  onClose,
  closeable = false
}) => {
  const iconList: Icons = {
    success: 'information',
    warning: 'alert-rhombus',
    danger: 'alert-octagon'
  };

  const borderColors: Colors = {
    success: 'border-success',
    warning: 'border-warning',
    danger: 'border-danger'
  };

  const textColors: Colors = {
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger'
  };

  return (
    <View
      style={style}
      className={classNames(
        'flex flex-row self-start p-3 rounded-xl border-2 w-full',
        borderColors[variant]
      )}
    >
      <Icon
        name={iconList[variant]}
        className={classNames('text-h1 self-center mr-3', textColors[variant])}
      />
      <View className="flex shrink pr-2">
        <Text size="h6" className="font-sans-bold">
          {title}
        </Text>
        <Text size="h6" className="flex text-gray-3">
          {text}
        </Text>
      </View>
      {closeable && (
        <TouchableOpacity onPress={onClose} className="absolute right-2 top-2">
          <Icon name="close" className="text-h3 text-gray-3" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Banner;
