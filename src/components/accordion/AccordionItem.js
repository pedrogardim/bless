import React, { useState, useRef, useEffect } from 'react'
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Animated,
} from 'react-native'
import { useTheme } from 'dopenative'
import PropTypes from 'prop-types'

const AccordionItem = ({ children, title, secondaryText, open, onPress }) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance, open)

  const animatedValue = useRef(new Animated.Value(0)).current

  const rotateZ = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  })

  const childHeight = 180

  useEffect(() => {
    open ? expand() : shrink()
  }, [open])

  const expand = () => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start()
  }

  const shrink = () => {
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start()
  }

  return (
    <View>
      <TouchableOpacity style={styles.accordionItem} onPress={onPress}>
        <Text style={styles.accordionTitleText}>{title}</Text>
        <Text style={styles.accordionItemSecondaryText} numberOfLines={1}>
          {secondaryText}
        </Text>
        <Animated.Image
          style={[
            styles.accordionItemIcon,
            {
              transform: [{ rotateZ }],
            },
          ]}
          source={theme.icons.expandMore}
        />
      </TouchableOpacity>
      <Animated.View
        style={[
          styles.accordionItemContent,
          {
            height: Animated.multiply(animatedValue, childHeight),
          },
        ]}>
        {children}
      </Animated.View>
    </View>
  )
}

AccordionItem.propTypes = {
  title: PropTypes.string,
  secondaryText: PropTypes.string,
  open: PropTypes.bool,
  onPress: PropTypes.func,
}

const dynamicStyles = (theme, appearance) => {
  return new StyleSheet.create({
    accordionItem: {
      borderBottomWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      height: 50,
      borderColor: theme.colors[appearance].hairline,
      flexDirection: 'row',
      paddingHorizontal: 16,
      borderTopWidth: 1,
      marginBottom: -1,
    },

    accordionTitleText: {
      fontSize: 14,
      color: theme.colors[appearance].primaryText,
      fontWeight: '500',
    },
    accordionItemSecondaryText: {
      fontSize: 12,
      color: theme.colors[appearance].primaryForeground,
      textOverflow: 'ellipsis',
      textBreak: '',
      marginLeft: 8,
      flex: 1,
    },
    accordionItemIcon: {
      height: 32,
      width: 32,
      tintColor: theme.colors[appearance].grey9,
      marginLeft: 'auto',
    },
  })
}

export default AccordionItem
