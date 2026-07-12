import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  Pressable,
  NativeSyntheticEvent,
  TextInputKeyPressEventData
} from 'react-native';
import classNames from 'classnames';
import Text from '../../foundation/Text/Text';

export interface OTPInputProps {
  length?: number;
  value: string;
  onChange?: (text: string) => void;
  onComplete?: (text: string) => void;
  label?: string;
  disabled?: boolean;
  helperText?: string | null;
  error?: boolean | null;
  autoFocus?: boolean;
  className?: string;
  style?: object[];
}

const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  label,
  disabled,
  helperText,
  error,
  autoFocus = false,
  className,
  style
}) => {
  const inputRef = useRef<TextInput>(null);
  const [focused, setFocused] = useState(false);

  const digits = value.replace(/\D/g, '').slice(0, length);
  const activeIndex = Math.min(digits.length, length - 1);

  const handleChange = (text: string) => {
    const next = text.replace(/\D/g, '').slice(0, length);
    onChange?.(next);
    if (next.length === length) {
      onComplete?.(next);
    }
  };

  const handleKeyPress = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>
  ) => {
    if (event.nativeEvent.key === 'Backspace' && digits.length === 0) {
      onChange?.('');
    }
  };

  return (
    <View style={style} className={className}>
      {label && (
        <Text size="h6" className="text-gray-4 mb-1">
          {label}
        </Text>
      )}
      <Pressable
        disabled={disabled}
        onPress={() => inputRef.current?.focus()}
        className="flex-row justify-between"
      >
        {Array.from({ length }).map((_, index) => {
          const digit = digits[index] ?? '';
          const isActive = focused && !disabled && index === activeIndex;

          return (
            <View
              key={index}
              className={classNames(
                'bg-gray-0',
                disabled && 'bg-background border-gray-2',
                'rounded-full',
                'border border-gray-0',
                isActive && 'border-gray-1',
                error && 'border-danger',
                'items-center justify-center',
                'h-12 w-12'
              )}
            >
              <Text
                size="h4"
                bold
                className={classNames(
                  'text-gray-5',
                  disabled && 'text-gray-2'
                )}
              >
                {digit}
              </Text>
            </View>
          );
        })}
      </Pressable>

      <TextInput
        ref={inputRef}
        value={digits}
        onChangeText={handleChange}
        onKeyPress={handleKeyPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        editable={!disabled}
        autoFocus={autoFocus}
        keyboardType="number-pad"
        inputMode="numeric"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        maxLength={length}
        caretHidden
        style={{
          position: 'absolute',
          opacity: 0,
          height: 1,
          width: 1
        }}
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

export default OTPInput;
