import React from 'react';
import { View, TextInput } from 'react-native';
import { FormSection } from '@ui/components';

import styles from './styles';

interface InputProps {
  label: string;
  multiline?: boolean;
  value: string;
  onChange: (text: string) => void;
  placeholder?: string | null;
  maxLength?: number;
}

const Input = ({
  label,
  multiline,
  value,
  onChange,
  placeholder,
  maxLength,
}: InputProps) => (
  <FormSection title={label} compact>
    <View style={styles.inputContainer}>
      <TextInput
        style={[styles.text, multiline && { height: 'auto' }]}
        onChangeText={onChange}
        value={value}
        multiline={multiline}
        maxLength={maxLength}
        placeholder={placeholder as string}
        placeholderTextColor="#e0e0e0"
        underlineColorAndroid="transparent"
        autoCorrect={false}
        spellCheck={false}
      />
    </View>
  </FormSection>
);

export default Input;
