import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import classNames from 'classnames';
import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';
import { Logo } from 'uikit/foundation';
import { Badge } from 'react-native-paper';
import { BadgeCounter } from 'uikit/feedback';

type Option = {
  value: string;
  label: string;
  icon?: string;
  logo?: boolean;
  badgeCount?: number;
};

export interface NavBarProps {
  value?: string;
  variant?: 'top' | 'bottom';
  options: Option[];
  onChange: (option: string, index: number) => void;
  style?: object;
  className?: string;
}

const NavBar: React.FC<NavBarProps> = ({
  value,
  variant = 'top',
  options,
  onChange = () => {},
  style
}) => (
  <View className={classNames('my-1')} style={style}>
    <View
      className={classNames(
        'flex flex-row',
        'rounded-full',
        variant === 'bottom' ? 'bg-gray-1' : 'bg-gray-0',
        variant === 'bottom' ? 'p-2' : 'p-1'
      )}
    >
      {options.map((opt, index) => {
        const selected = value === opt.value;
        const optLabel = opt.label;
        return (
          <TouchableOpacity
            activeOpacity={0.5}
            key={opt.value}
            onPress={() => onChange(opt.value, index)}
            className={classNames(
              'flex flex-row grow',
              'justify-center',
              'items-center',
              'rounded-full',
              variant === 'bottom' ? 'py-2 px-3' : 'py-1 px-3',
              selected && 'bg-primary'
            )}
          >
            {!!opt.badgeCount && (
              <BadgeCounter
                label={opt.badgeCount.toString()}
                variant="danger"
                className={classNames(
                  'absolute',
                  selected ? '-top-1 -right-1' : 'top-0 right-1'
                )}
              />
            )}
            {opt.icon && (
              <Icon
                name={opt.icon as string}
                className={classNames(
                  'text-h3 self-center',
                  selected ? 'text-white' : 'text-gray-3'
                )}
              />
            )}

            {opt.logo && (
              <Logo
                color="secondary"
                width={16}
                height={24}
                className="-mb-[6]"
              />
            )}

            {selected && opt.label && (
              <Text size="h6" className="ml-2">
                {optLabel}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  </View>
);

export default NavBar;
