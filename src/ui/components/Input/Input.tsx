import React from 'react';
import {
  View,
  TextInput,
  KeyboardTypeOptions,
  InputModeOptions,
} from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import FormSection from '../FormSection/FormSection';

import styles from './styles';

interface InputProps {
  label: string;
  multiline?: boolean;
  value: string;
  onChange?: (text: string) => void;
  placeholder?: string | null;
  maxLength?: number;
  inputMode?: InputModeOptions;
  keyboardType?: KeyboardTypeOptions;
  disabled?: boolean;
  error?: string;
}

const Input = ({
  label,
  multiline,
  value,
  onChange,
  placeholder,
  maxLength,
  inputMode,
  keyboardType,
  disabled,
  error,
}: InputProps) => {
  const { colors } = useTheme();
  return (
    <>
      <FormSection title={label} compact>
        <View
          style={{
            ...styles.inputContainer,
            ...(error && {
              borderColor: colors.primary,
              borderWidth: 1,
              marginTop: -1,
              marginLeft: -1,
            }),
          }}
        >
          <TextInput
            style={[
              styles.text,
              multiline && styles.multiline,
              disabled && {
                color: colors.tertiary,
              },
            ]}
            onChangeText={onChange}
            value={value}
            multiline={multiline}
            maxLength={maxLength}
            placeholder={placeholder as string}
            placeholderTextColor={colors.tertiary}
            underlineColorAndroid="transparent"
            autoCorrect={false}
            spellCheck={false}
            inputMode={inputMode}
            keyboardType={keyboardType}
            editable={!disabled}
          />
        </View>
      </FormSection>
      {error && (
        <Text style={{ ...styles.errorMessage, ...{ color: colors.primary } }}>
          {error}
        </Text>
      )}
    </>
  );
};

export default Input;
