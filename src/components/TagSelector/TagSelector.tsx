import React, { useCallback } from 'react';
import { ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import styles from './styles';
import Tag from '../Tag/Tag';

interface TagSelectorProps {
  options: string[];
  onChange: (selection: string[]) => void;
  selection: string[];
  maxItems: number;
  section: string;
  style: {
    [key: string]: any;
  };
  contentContainerStyle: {
    [key: string]: any;
  };
}

const TagSelector = ({
  options,
  onChange,
  selection,
  maxItems,
  section,
  style,
  contentContainerStyle,
}: TagSelectorProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const onTagPress = useCallback(
    (tag: string) => {
      onChange(
        selection.includes(tag)
          ? selection.filter(e => e !== tag)
          : selection.length < maxItems
          ? [...selection, tag]
          : [...selection.slice(1), tag],
      );
    },
    [maxItems, onChange, selection],
  );

  return (
    <ScrollView
      style={[styles.container, style, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
    >
      {options.map(tag => (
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

export default TagSelector;
