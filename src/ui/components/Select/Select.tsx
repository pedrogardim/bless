import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
//@ts-ignore
import ActionSheet from 'react-native-actionsheet';

import { useTranslation } from 'react-i18next';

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
  const actionSheetRef = React.createRef();
  const { t } = useTranslation();

  const handleSelect = (index: number) => {
    index < options.length && onSelect(options[index]);
  };

  return (
    <TouchableOpacity
      onPress={() => (actionSheetRef.current as any).show()}
      style={styles.button}
    >
      <Text style={styles.text}>{label}</Text>
      <Text style={styles.text}>{t(opt[options.indexOf(value)])}</Text>
      <ActionSheet
        ref={actionSheetRef}
        title={label}
        options={[...opt.map(e => t(e)), t('ui.cancel')]}
        cancelButtonIndex={opt.length}
        onPress={handleSelect}
      />
    </TouchableOpacity>
  );
};

export default Select;
