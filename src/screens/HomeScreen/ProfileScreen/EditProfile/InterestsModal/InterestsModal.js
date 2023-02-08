import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Modal } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';
import { TagSelector } from '@ui/components';

import hobbiesList from './optionsLists';

const InterestsModal = ({ selection, onChange }) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const onSelectorChange = value => onChange(value);

  const localizedAlphabeticSort = (a, b) =>
    t(`myInterests.${a}`) < t(`myInterests.${b}`)
      ? -1
      : t(`myInterests.${a}`) > t(`myInterests.${b}`)
      ? 1
      : 0;

  const values = hobbiesList
    .sort(localizedAlphabeticSort)
    .filter(e =>
      t(`myInterests.${e}`).toLowerCase().includes(searchValue.toLowerCase()),
    );

  return (
    <>
      <View>
        <View style={styles.titleContainer}>
          <Text style={{ ...styles.title }}>
            {t('profile.fields.myInterests')}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={() => setOpen(true)}
        >
          <Text
            style={styles.buttonText}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {selection && selection.map(e => t(`myInterests.${e}`)).join(', ')}
          </Text>
          <Icon size={20} name="chevron-right" styles={styles.icon} />
        </TouchableOpacity>
      </View>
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
            values={values}
            onChange={sel => onSelectorChange(sel)}
            initialSelection={selection && selection}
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
