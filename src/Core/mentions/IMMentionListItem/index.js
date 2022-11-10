import React from 'react'
import { Text, View, TouchableOpacity } from 'react-native'
import FastImage from 'react-native-fast-image'
import { useTheme } from 'dopenative'
import dynamicStyles from './styles'

export default function IMMentionListItem(props) {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const onSuggestionTap = (user, hidePanel) => {
    props.onSuggestionTap(user)
  }

  const { item: user } = props

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onSuggestionTap(user)}
      style={[
        styles.mentionItemContainer,
        // editorStyles.mentionListItemWrapper,
      ]}>
      <View style={styles.mentionPhotoContainer}>
        <View style={styles.mentionPhoto}>
          <FastImage
            source={{ uri: user.profilePictureURL }}
            style={[styles.mentionPhoto]}
          />
        </View>
      </View>
      <View style={styles.mentionNameContainer}>
        <Text style={styles.mentionName}>{user.name}</Text>
      </View>
    </TouchableOpacity>
  )
}
