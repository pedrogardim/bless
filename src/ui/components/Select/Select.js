import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import ActionSheet from 'react-native-actionsheet';

import { useTranslation } from 'react-i18next';
import FormSection from '../FormSection/FormSection';

import styles from './styles';

const Select = ({
  title,
  placeholder,
  options,
  displayOptions,
  value,
  onSelect,
}) => {
  const opt = displayOptions || options;
  const actionSheetRef = React.createRef();
  const { t } = useTranslation();

  const handleSelect = i => {
    i < options.length && onSelect(options[i]);
  };

  return (
    <FormSection title={title}>
      <TouchableOpacity
        onPress={() => actionSheetRef.current.show()}
        style={styles.button}>
        <Text style={styles.text}>{placeholder}</Text>
        <Text style={styles.text}>{t(opt[options.indexOf(value)])}</Text>
        <ActionSheet
          ref={actionSheetRef}
          title={placeholder}
          options={[...opt.map(e => t(e)), t('ui.cancel')]}
          cancelButtonIndex={opt.length}
          onPress={handleSelect}
        />
      </TouchableOpacity>
    </FormSection>
  );
};

export default Select;
