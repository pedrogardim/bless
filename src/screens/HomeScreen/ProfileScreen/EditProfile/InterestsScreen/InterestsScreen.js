import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import styles from './styles';
import { TagSelector } from '@ui/components';

import hobbiesList from './optionsLists';

const InterestsScreen = ({ selection, onChange }) => {
  const { t } = useTranslation();

  const [searchValue, setSearchValue] = useState('');

  const onSelectorChange = value => onChange && onChange();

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
    <View style={styles.container}>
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
      />
    </View>
  );
};

export default InterestsScreen;
