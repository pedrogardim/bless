import React from 'react';
import {
  View,
  TextInput,
  KeyboardTypeOptions,
  InputModeOptions,
} from 'react-native';
import classNames from 'classnames';
import Text from '../../foundation/Text/Text';
import { theme } from '../../../tailwind.config';

export interface InputProps {
  type?: 'text' | 'textarea';
  label: string;
  value: string;
  onChange?: (text: string) => void;
  placeholder?: string | null;
  maxLength?: number;
  inputMode?: InputModeOptions;
  keyboardType?: KeyboardTypeOptions;
  disabled?: boolean;
  helperText?: string | null;
  error?: boolean | null;
  className?: string;
  style?: object[];
}

const Input: React.FC<InputProps> = ({
  type = 'text',
  label,
  value,
  onChange,
  placeholder,
  maxLength,
  inputMode,
  keyboardType,
  disabled,
  helperText,
  error,
  style,
}) => {
  return (
    <View style={style}>
      {label && (
        <Text size="h6" className="text-gray-4 mb-1">
          {label}
        </Text>
      )}
      <TextInput
        className={classNames(
          'font-sans',
          'bg-gray-1 text-gray-5',
          disabled && 'bg-gray text-gray-2',
          'py-3 px-4',
          'rounded-full',
          'border border-gray-1',
          'focus:border-gray-4',
          error && 'border-danger',
          type === 'textarea' && 'rounded-3xl h-20',
        )}
        onChangeText={onChange}
        value={value}
        multiline={type === 'textarea'}
        maxLength={maxLength}
        placeholder={placeholder as string}
        placeholderTextColor={theme?.colors?.gray[3]}
        underlineColorAndroid="transparent"
        autoCorrect={false}
        spellCheck={false}
        inputMode={inputMode}
        keyboardType={keyboardType}
        editable={!disabled}
      />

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

export default Input;
