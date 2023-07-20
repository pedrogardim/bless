import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import classNames from 'classnames';

import Text from '../../foundation/Text/Text';
import Icon from '../../foundation/Icon/Icon';

export interface AccordionProps {
  variant?: 'default' | 'background';
  show: boolean;
  title: string;
  children: React.ReactNode;
  style?: object[];
  onPress?: VoidFunction;
}

const Accordion: React.FC<AccordionProps> = ({
  variant = 'background',
  show,
  title,
  children,
  style,
  onPress
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.5}
        className={classNames(
          'flex flex-row justify-between py-2',
          variant === 'background' && 'px-4 bg-gray-1'
        )}
      >
        <Text size="h5" className="flex-1 font-sans-bold mt-[2px]">
          {title}
        </Text>
        <Icon
          name={show ? 'chevron-up' : 'chevron-down'}
          className="text-h3 ml-3"
        />
      </TouchableOpacity>
      <View style={style} className={classNames(!show && 'hidden')}>
        {children}
      </View>
    </>
  );
};

export default Accordion;
