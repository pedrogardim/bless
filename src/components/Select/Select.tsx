import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';

import { useTranslation } from 'react-i18next';
import { useActionSheet } from '@expo/react-native-action-sheet';

import styles from './styles';

interface SelectProps {
  label: string;
  options: string[];
  displayOptions: string[];
  value: string;
  onSelect: (value: string) => void;
}

const Select = ({
  label,
  options,
  displayOptions,
  value,
  onSelect,
}: SelectProps) => {
  const opt = displayOptions || options;
  const { t } = useTranslation();
  const { showActionSheetWithOptions } = useActionSheet();

  const handleSelect = (index: number | undefined) => {
    (index as number) < options.length && onSelect(options[index as number]);
  };

  const openActionSheet = () =>
    showActionSheetWithOptions(
      {
        options: [...opt.map(e => t(e)), t('ui.cancel')],
        cancelButtonIndex: opt.length,
      },
      handleSelect,
    );

  return (
    <TouchableOpacity onPress={openActionSheet} style={styles.button}>
      <Text style={styles.text}>{label}</Text>
      <Text style={styles.text}>{t(opt[options.indexOf(value)])}</Text>
    </TouchableOpacity>
  );
};

export default Select;
