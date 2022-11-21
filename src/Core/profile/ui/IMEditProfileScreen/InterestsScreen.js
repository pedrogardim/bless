import React, { useState } from 'react'
import { View, SafeAreaView, TextInput, Image } from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
import dynamicStyles from './styles'
import TagSelector from '../../../../components/tag/TagSelector'

import { hobbiesList } from '../../../../config/lists'

export default function InterestsScreen({ formData, setFormData }) {
  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()

  const [searchValue, setSearchValue] = useState('')

  const styles = dynamicStyles(theme, appearance)

  const onSelectorChange = value =>
    setFormData(prev => ({
      ...prev,
      interests: value,
    }))

  const localizedAlphabeticSort = (a, b) =>
    localized(a) < localized(b) ? -1 : localized(a) > localized(b) ? 1 : 0

  const values = hobbiesList
    .sort(localizedAlphabeticSort)
    .filter(e => localized(e).toLowerCase().includes(searchValue.toLowerCase()))

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <View style={styles.searchInputContainer}>
          <Image style={styles.searchInputIcon} source={theme.icons.search} />
          <TextInput
            style={styles.searchInput}
            onChangeText={text => setSearchValue(text)}
            value={searchValue}
          />
        </View>
        <TagSelector
          values={values}
          onChange={sel => onSelectorChange(sel)}
          initialSelection={formData.interests && formData.interests}
          maxItems={6}
        />
      </SafeAreaView>
    </View>
  )
}
