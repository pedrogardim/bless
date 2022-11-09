import React from 'react'
import { Image } from 'react-native'
import Button from 'react-native-button'
import { useTranslations } from 'dopenative'

import styles from './styles'

export default function IMGoogleSignInButton({ onPress }) {
  const { localized } = useTranslations()
  return (
    <Button
      containerStyle={styles.googleContainer}
      style={styles.googleText}
      onPress={onPress}>
      <Image
        source={require('../../../../assets/icons/googlebutton.png')}
        style={styles.googleIcon}
      />
      {localized('Login With Google')}
    </Button>
  )
}
