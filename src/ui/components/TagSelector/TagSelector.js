import React, { useState, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';

import styles from './styles';
import Tag from '../Tag/Tag';

const TagSelector = ({
  values,
  onChange,
  initialSelection,
  maxItems,
  section,
  style,
  contentContainerStyle,
}) => {
  const { t } = useTranslation();
  const [selection, setSelection] = useState(initialSelection || []);

  const onTagPress = tag =>
    setSelection(prev =>
      prev.includes(tag)
        ? prev.filter(e => e !== tag)
        : prev.length < maxItems
        ? [...prev, tag]
        : [...prev.slice(1), tag],
    );

  useEffect(() => {
    onChange && onChange(selection);
  }, [selection, onChange]);

  return (
    <ScrollView
      style={[styles.container, style]}
      contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
    >
      {values.map(tag => (
        <Tag
          key={tag}
          label={t(`${section}.${tag}`)}
          selected={selection.includes(tag)}
          onPress={() => onTagPress(tag)}
        />
      ))}
    </ScrollView>
  );
};

// TagSelector.propTypes = {
//   values: PropTypes.array.isRequired,
//   onChange: PropTypes.func,
//   initialSelection: PropTypes.array,
//   maxItems: PropTypes.number,
// };

export default TagSelector;
