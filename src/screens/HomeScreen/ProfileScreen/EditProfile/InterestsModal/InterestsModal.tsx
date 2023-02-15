import React, { useState, useMemo, useCallback } from 'react';
import { View, TextInput, TouchableOpacity, Modal } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

//@ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';
import { FormSection, TagSelector } from '@ui/components';

import hobbiesList from './optionsLists';

interface InterestsModalProps {
  selection: string[];
  onChange: (newSelection: string[]) => void;
}

const InterestsModal = ({ selection, onChange }: InterestsModalProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const onSelectorChange = useCallback(
    (value: string[]) => onChange(value),
    [onChange],
  );

  const localizedAlphabeticSort = useCallback(
    (a: string, b: string) =>
      t(`myInterests.${a}`) < t(`myInterests.${b}`)
        ? -1
        : t(`myInterests.${a}`) > t(`myInterests.${b}`)
        ? 1
        : 0,
    [t],
  );

  const options = useMemo(
    () =>
      hobbiesList
        .sort(localizedAlphabeticSort)
        .filter(e =>
          t(`myInterests.${e}`)
            .toLowerCase()
            .includes(searchValue.toLowerCase()),
        ),
    [localizedAlphabeticSort, t, searchValue],
  );

  return (
    <>
      <FormSection title={t('profile.fields.myInterests')} compact>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => setOpen(true)}
        >
          <Text
            style={[
              styles.buttonText,
              selection?.length === 0 && { color: colors.tertiary },
            ]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {selection?.length
              ? selection.map(e => t(`myInterests.${e}`)).join(', ')
              : t('moreAboutMe.placeholder')}
          </Text>
          <Icon size={20} name="chevron-right" styles={styles.icon} />
        </TouchableOpacity>
      </FormSection>
      <Modal animationType="slide" visible={open}>
        <View style={[styles.container, { marginTop: insets.top }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setOpen(false)}
          >
            <Icon color="gray" name="chevron-left" size={32} />
          </TouchableOpacity>
          <View style={styles.searchInputContainer}>
            <Icon
              style={styles.searchInputIcon}
              name="magnify"
              size={16}
              color="gray"
            />
            <TextInput
              style={styles.searchInput}
              onChangeText={text => setSearchValue(text)}
              value={searchValue}
            />
          </View>
          <TagSelector
            options={options}
            onChange={onSelectorChange}
            selection={selection}
            maxItems={6}
            section="myInterests"
            contentContainerStyle={{
              paddingBottom: insets.bottom + 64,
            }}
          />
        </View>
      </Modal>
    </>
  );
};

export default InterestsModal;
