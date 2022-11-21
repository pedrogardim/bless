import React, { useState, useEffect } from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
import PropTypes from 'prop-types'
import Tag from './Tag'

const TagSelector = ({ values, onChange, initialSelection, maxItems }) => {
  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()
  const styles = dynamicStyles(theme, appearance)

  const [selection, setSelection] = useState(initialSelection || [])

  const onTagPress = tag =>
    setSelection(prev =>
      prev.includes(tag)
        ? prev.filter(e => e !== tag)
        : prev.length < maxItems
        ? [...prev, tag]
        : [...prev.slice(1), tag],
    )

  useEffect(() => {
    onChange && onChange(selection)
  }, [selection])

  return (
    <ScrollView
      style={[styles.container]}
      contentContainerStyle={[styles.contentContainer]}>
      {values.map(tag => (
        <Tag
          key={tag}
          label={localized(tag)}
          selected={selection.includes(tag)}
          onPress={() => onTagPress(tag)}
        />
      ))}
    </ScrollView>
  )
}

TagSelector.propTypes = {
  values: PropTypes.array.isRequired,
  onChange: PropTypes.func,
  initialSelection: PropTypes.array,
  maxItems: PropTypes.number,
}

const dynamicStyles = (theme, appearance) => {
  return new StyleSheet.create({
    container: {
      width: '100%',
      flex: 1,
    },
    contentContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  })
}

export default TagSelector
