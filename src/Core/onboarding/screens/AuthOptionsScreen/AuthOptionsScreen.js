import React, { useState } from 'react'
import { Alert, Image, Keyboard, View } from 'react-native'
import Button from 'react-native-button'
import { useTheme, useTranslations } from 'dopenative'
import appleAuth, {
  AppleButton,
} from '@invertase/react-native-apple-authentication'
import TNActivityIndicator from '../../../truly-native/TNActivityIndicator'
import { setUserData } from '../../redux/auth'
import { useDispatch } from 'react-redux'
import { localizedErrorMessage } from '../../api/ErrorCode'
import TermsOfUseView from '../../components/TermsOfUseView'
import dynamicStyles from './styles'
import { useOnboardingConfig } from '../../hooks/useOnboardingConfig'
import { useAuth } from '../../hooks/useAuth'

const AuthOptionsScreen = ({ navigation, route }) => {
  const { isSigningUp } = route.params

  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const authManager = useAuth()
  const dispatch = useDispatch()

  const styles = dynamicStyles(theme, appearance)
  const { config } = useOnboardingConfig()
  const [loading, setLoading] = useState(false)

  const appleButtonStyle = config.isAppleAuthEnabled
    ? {
        dark: AppleButton?.Style?.WHITE,
        light: AppleButton?.Style?.BLACK,
        'no-preference': AppleButton?.Style?.WHITE,
      }
    : {}

  const onFBButtonPress = () => {
    setLoading(true)
    authManager.loginOrSignUpWithFacebook(config).then(response => {
      if (response?.user) {
        const user = response.user
        dispatch(setUserData({ user }))
        Keyboard.dismiss()
        navigation.reset({
          index: 0,
          routes: [
            {
              name: response.accountCreated ? 'Onboarding' : 'MainStack',
              params: { user },
            },
          ],
        })
      } else {
        setLoading(false)
        Alert.alert(
          '',
          localizedErrorMessage(response.error, localized),
          [{ text: localized('OK') }],
          {
            cancelable: false,
          },
        )
      }
    })
  }

  const onGoogleButtonPress = () => {
    setLoading(true)
    authManager.loginOrSignUpWithGoogle(config).then(response => {
      if (response?.user) {
        console.log(response)
        const user = response.user
        dispatch(setUserData({ user }))
        Keyboard.dismiss()
        navigation.reset({
          index: 0,
          routes: [
            {
              name: response.accountCreated ? 'Onboarding' : 'MainStack',
              params: { user },
            },
          ],
        })
      } else {
        setLoading(false)
        Alert.alert(
          '',
          localizedErrorMessage(response.error, localized),
          [{ text: localized('OK') }],
          {
            cancelable: false,
          },
        )
      }
    })
  }

  const onAppleButtonPress = async () => {
    setLoading(true)
    authManager.loginOrSignUpWithApple(config).then(response => {
      if (response?.user) {
        const user = response.user
        dispatch(setUserData({ user }))
        Keyboard.dismiss()
        navigation.reset({
          index: 0,
          routes: [
            {
              name: response.accountCreated ? 'Onboarding' : 'MainStack',
              params: { user },
            },
          ],
        })
      } else {
        setLoading(false)
        Alert.alert(
          '',
          localizedErrorMessage(response.error, localized),
          [{ text: localized('OK') }],
          {
            cancelable: false,
          },
        )
      }
    })
  }

  const onSmsButtonPress = () => {
    navigation.navigate('Sms', { isSigningUp })
  }

  return (
    <View style={styles.container}>
      {appleAuth.isSupported && (
        <AppleButton
          cornerRadius={25}
          style={styles.appleButtonContainer}
          buttonStyle={appleButtonStyle[appearance]}
          buttonType={AppleButton.Type.SIGN_IN}
          onPress={() => onAppleButtonPress()}
        />
      )}
      <Button
        containerStyle={styles.facebookContainer}
        style={styles.facebookText}
        onPress={() => onFBButtonPress()}>
        {localized('Login With Facebook')}
      </Button>
      <Button
        containerStyle={styles.googleContainer}
        style={styles.googleText}
        onPress={onGoogleButtonPress}>
        <Image
          source={require('../../../../assets/icons/googlebutton.png')}
          style={styles.googleIcon}
        />
        {localized('Login With Google')}
      </Button>
      <Button
        containerStyle={styles.smsButtonContainer}
        style={styles.smsText}
        onPress={onSmsButtonPress}>
        {localized('Login With Sms')}
      </Button>

      {loading && <TNActivityIndicator />}
    </View>
  )
}

export default AuthOptionsScreen
