import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import classNames from 'classnames';
import Text from '../../foundation/Text/Text';
import Icon, { MaterialIconType } from 'uikit/foundation/Icon/Icon';

type Option = {
  value: string;
  label: string;
  icon?: MaterialIconType;
};

export interface ButtonBarProps {
  value?: string;
  label?: string;
  options: Option[];
  onChange: (option: string, index: number) => void;
  style?: object;
  className?: string;
}

const ButtonBar: React.FC<ButtonBarProps> = ({
  value,
  label,
  options,
  onChange = () => {},
  style
}) => (
  <View className="my-1 self-stretch" style={style}>
    {label && (
      <Text size="h6" className="text-gray-4 mb-1">
        {label}
      </Text>
    )}
    <View
      className={classNames(
        'flex flex-row',
        'rounded-full',
        'bg-gray-0',
        'h-10'
      )}
    >
      {options.map((opt, index) => {
        const selected = value === opt.value;
        const optLabel = opt.label || opt.value;
        return (
          <TouchableOpacity
            activeOpacity={0.5}
            key={opt.value}
            onPress={() => onChange(opt.value, index)}
            className={classNames(
              'flex flex-1 justify-center items-center rounded-full flex-row px-1',
              selected && 'bg-primary outline'
            )}
          >
            {opt.icon && (
              <Icon
                name={opt.icon}
                className={classNames('text-lg mr-1', selected && 'text-white')}
              />
            )}
            <Text
              size="h6"
              bold={selected}
              numberOfLines={1}
              className={classNames(selected && 'text-white')}
            >
              {optLabel}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  </View>
);

export default ButtonBar;
