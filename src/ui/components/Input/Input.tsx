import React from 'react';
import {
  View,
  TextInput,
  KeyboardTypeOptions,
  InputModeOptions,
} from 'react-native';
import { useTheme } from 'react-native-paper';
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
}: InputProps) => {
  const { colors } = useTheme();
  return (
    <FormSection title={label} compact>
      <View style={styles.inputContainer}>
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
  );
};

export default Input;
