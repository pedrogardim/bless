import React, { useRef } from 'react'
import { Linking } from 'react-native'
import ParsedText from 'react-native-parsed-text'
import styles from './styles'

export default function IMRichTextView(props) {
  const {
    children,
    onHashTagPress,
    defaultTextStyle,
    nameStyle,
    hashTagStyle,
    phoneStyle,
    emailStyle,
  } = props

  const onEmailPress = async (email, matchIndex) => {
    await Linking.openURL(`mailto:${email}`)
  }

  const onPhonePress = async (phoneNumber, matchIndex) => {
    await Linking.openURL(`tel:${phoneNumber}`)
  }

  const onUrlPress = async (url, matchIndex) => {
    const followsProtocol = url.startsWith('http')

    if (followsProtocol) {
      await Linking.openURL(url)
    } else {
      await Linking.openURL(`https://${url}`)
    }
  }

  const onUserPress = (user, matchIndex) => {
    let pattern = /@\[([^\]]+?)\]\(id:([^\]]+?)\)/gim
    let match = pattern.exec(user)
    const userInfo = {
      name: match[1],
      userID: match[2],
      id: match[2],
    }

    props.onUserPress(userInfo)
  }

  const renderText = (matchingString, matches) => {
    let pattern = /@\[([^\]]+?)\]\(id:([^\]]+?)\)/gim
    let match = pattern.exec(matchingString)

    return `${match[1]}`
  }

  return (
    <ParsedText
      style={defaultTextStyle}
      parse={[
        { type: 'url', style: styles.url, onPress: onUrlPress },
        {
          type: 'phone',
          style: [styles.phone, phoneStyle],
          onPress: onPhonePress,
        },
        {
          type: 'email',
          style: [styles.email, emailStyle],
          onPress: onEmailPress,
        },
        {
          pattern: /@\[([^\]]+?)\]\(id:([^\]]+?)\)/gim,
          style: [styles.name, nameStyle],
          onPress: props.onUserPress && onUserPress,
          renderText,
        },
        {
          pattern: /#(\w+)/,
          style: [styles.hashTag, hashTagStyle],
          onPress: onHashTagPress,
        },
      ]}
      childrenProps={{ allowFontScaling: false }}>
      {children}
    </ParsedText>
  )
}
