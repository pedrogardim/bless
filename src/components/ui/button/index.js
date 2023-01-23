import React from 'react'
import { TouchableOpacity, Text } from 'react-native'

const Button = ({ containerStyle, style, onPress, children }) => {
  return (
    <TouchableOpacity onPress={onPress} style={containerStyle}>
      <Text
        style={{
          fontWeight: '500',
          textAlign: 'center',
          fontSize: 16,
          ...style,
        }}>
        {children}
      </Text>
    </TouchableOpacity>
  )
}

export default Button
