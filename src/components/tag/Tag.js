import React from 'react'
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native'
import { useTheme } from 'dopenative'
import PropTypes from 'prop-types'

const Tag = props => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const { label, selected, onPress } = props

  return (
    <TouchableOpacity onPress={onPress && onPress} disabled={!onPress}>
      <View
        style={[styles.tagContainer, selected && styles.tagContainerSelected]}>
        <Text style={[styles.tagText, selected && styles.tagTextSelected]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  )
}

Tag.propTypes = {
  label: PropTypes.string.isRequired,
  selected: PropTypes.bool,
  onPress: PropTypes.func,
}

const dynamicStyles = (theme, appearance) => {
  const colorSet = theme.colors[appearance]
  return new StyleSheet.create({
    tagContainer: {
      height: 32,
      marginTop: 8,
      marginLeft: 8,
      borderWidth: 1,
      borderColor: colorSet.grey9,
      borderRadius: 8,
      paddingLeft: 12,
      paddingRight: 12,
      justifyContent: 'center',
    },
    tagContainerSelected: {
      borderColor: colorSet.primaryForeground,
    },
    tagText: { color: colorSet.grey9 },
    tagTextSelected: { color: colorSet.primaryForeground },
  })
}

export default Tag
