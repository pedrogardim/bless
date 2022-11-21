import React, { useState } from 'react'
import { View, Text, TextInput, SafeAreaView } from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
import dynamicStyles from './styles'
import Accordion from '../../../../components/accordion/Accordion'
import AccordionItem from '../../../../components/accordion/AccordionItem'
import TagSelector from '../../../../components/tag/TagSelector'

import { userDataLists } from '../../../../config/lists'

export default function BasicProfileScreen({ formData, setFormData }) {
  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()

  const styles = dynamicStyles(theme, appearance)

  const onSelectorChange = (key, values) =>
    setFormData(prev => ({
      ...prev,
      moreAboutMe: { ...prev.moreAboutMe, [key]: values },
    }))

  const fields = [
    {
      label: localized('Church'),
      key: 'church',
      maxItems: 3,
    },
    {
      label: localized('Education'),
      key: 'education',
      maxItems: 1,
    },
    {
      label: localized('Civil Status'),
      key: 'civilStatus',
      maxItems: 1,
    },

    {
      label: localized('Children'),
      key: 'childrenOptions',
      maxItems: 1,
    },
    {
      label: localized('Drink'),
      key: 'drinkOptions',
      maxItems: 1,
    },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <Accordion>
          {fields.map(field => (
            <AccordionItem
              title={field.label}
              secondaryText={
                formData.moreAboutMe &&
                formData.moreAboutMe[field.key] &&
                formData.moreAboutMe[field.key]
                  .map(e => localized(e))
                  .join(', ')
              }>
              <TagSelector
                values={userDataLists[field.key]}
                onChange={sel => onSelectorChange(field.key, sel)}
                initialSelection={
                  formData.moreAboutMe &&
                  formData.moreAboutMe[field.key] &&
                  formData.moreAboutMe[field.key]
                }
                maxItems={field.maxItems}
              />
            </AccordionItem>
          ))}
        </Accordion>
      </SafeAreaView>
    </View>
  )
}
