import React from 'react';
import { TouchableHighlight, View } from 'react-native';
import { theme } from '../../../tailwind.config';
import Icon from '../../foundation/Icon/Icon';
import Text from '../../foundation/Text/Text';
import classNames from 'classnames';

type Option = {
  label: string;
  value: string;
};

export interface SelectProps {
  options: Option[];
  value?: string;
  onSelect?: (value: string, index: number) => void;
  helperText?: string | null;
  error?: boolean | null;
  className?: string;
  style?: object[];
}

const Select: React.FC<SelectProps> = ({
  options,
  value,
  onSelect,
  style,
  helperText,
  error = false
}) => {
  return (
    <View style={style}>
      {options.map((item: Option, index: number) => {
        const selected = value === item.value;
        return (
          <TouchableHighlight
            key={index}
            onPress={onSelect ? () => onSelect(item.value, index) : undefined}
            disabled={selected}
            underlayColor={theme?.extend?.colors?.gray[0]}
            className={classNames(
              'my-2',
              'py-3 px-5',
              // 'border border-gray-2',
              'rounded-full',
              'bg-gray-1',
              selected && 'bg-primary border-primary',
              'flex-row items-center justify-between'
            )}
          >
            <>
              <Text
                size="h5"
                bold={selected}
                className={classNames(selected && 'text-white')}
              >
                {item.label}
              </Text>
              {selected && <Icon name="check" className="text-white text-h4" />}
            </>
          </TouchableHighlight>
        );
      })}
      {helperText && (
        <Text
          size="h7"
          className={classNames('mt-1', 'text-gray-2', error && 'text-danger')}
        >
          {helperText}
        </Text>
      )}
    </View>
  );
};

export default Select;
