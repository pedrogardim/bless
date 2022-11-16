import React, { useState, useEffect } from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import { useTheme } from 'dopenative'
import PropTypes from 'prop-types'
import Tag from './Tag'

const TagSelector = props => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const { values, onChange } = props

  const [selection, setSelection] = useState(props.selection || [])

  useEffect(() => {
    onChange && onChange(selection)
  }, [selection])

  return (
    <ScrollView
      style={[styles.container, props.style]}
      contentContainerStyle={[styles.container, props.contentContainerStyle]}>
      {values.map(tag => (
        <Tag
          label={tag}
          selected={selection.includes(tag)}
          onPress={() =>
            setSelection(prev =>
              prev.includes(tag) ? prev.filter(e => e !== tag) : [...prev, tag],
            )
          }
        />
      ))}
    </ScrollView>
  )
}

TagSelector.propTypes = {
  style: PropTypes.object,
  contentContainerStyle: PropTypes.object,
  values: PropTypes.array.isRequired,
  onChange: PropTypes.func,
}

const dynamicStyles = (theme, appearance) => {
  const colorSet = theme.colors[appearance]
  return new StyleSheet.create({
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      width: '100%',
    },
  })
}

export default TagSelector
