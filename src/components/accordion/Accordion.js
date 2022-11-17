import React, { useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { useTheme } from 'dopenative'
import PropTypes from 'prop-types'

const Accordion = ({ children, multi }) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const [selectedItem, setSelectedItem] = useState(multi ? [] : null)

  const onAccordionItemPress = index => {
    setSelectedItem(prev =>
      multi
        ? prev.includes(index)
          ? prev.filter(e => e !== index)
          : [...prev, index]
        : prev === index
        ? null
        : index,
    )
  }

  return (
    <View style={[styles.container]} contentContainerStyle={[styles.container]}>
      {React.Children.map(children, (child, index) =>
        React.cloneElement(child, {
          ...child.props,
          onPress: () => onAccordionItemPress(index),
          open: multi ? selectedItem.includes(index) : selectedItem === index,
        }),
      )}
    </View>
  )
}

Accordion.propTypes = {
  multi: PropTypes.bool,
}

const dynamicStyles = (theme, appearance) => {
  return new StyleSheet.create({
    container: {
      width: '100%',
      borderColor: theme.colors[appearance].hairline,
      borderBottomWidth: 1,
    },
  })
}

export default Accordion
