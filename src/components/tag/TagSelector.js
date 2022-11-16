import React, { useState, useEffect } from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import { useTheme } from 'dopenative'
import PropTypes from 'prop-types'
import Tag from './Tag'

const TagSelector = ({ values, onChange, initialSelection }) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const [selection, setSelection] = useState(initialSelection || [])

  const onTagPress = tag =>
    setSelection(prev =>
      prev.includes(tag) ? prev.filter(e => e !== tag) : [...prev, tag],
    )

  useEffect(() => {
    onChange && onChange(selection)
  }, [selection])

  return (
    <ScrollView
      style={[styles.container]}
      contentContainerStyle={[styles.container]}>
      {values.map(tag => (
        <Tag
          label={tag}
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
  initialSelections: PropTypes.array,
}

const dynamicStyles = (theme, appearance) => {
  return new StyleSheet.create({
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      width: '100%',
      flex: 1,
    },
  })
}

export default TagSelector
