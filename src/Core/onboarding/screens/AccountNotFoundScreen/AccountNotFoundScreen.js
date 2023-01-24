import React, { useState } from 'react'
import { Alert, Image, Keyboard, View, Text } from 'react-native'
import Button from '@ui/button'
import { useTheme, useTranslations } from 'dopenative'
import appleAuth, {
  AppleButton,
} from '@invertase/react-native-apple-authentication'
import TNActivityIndicator from '../../../truly-native/TNActivityIndicator'
import { setUserData } from '../../redux/auth'
import { useDispatch } from 'react-redux'
import { localizedErrorMessage } from '../../api/ErrorCode'
import dynamicStyles from './styles'
import { useOnboardingConfig } from '../../hooks/useOnboardingConfig'
import auth from '@react-native-firebase/auth'

const AccountNotFoundScreeen = ({ navigation, route }) => {
  const { user } = route.params

  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()

  const styles = dynamicStyles(theme, appearance)
  const { config } = useOnboardingConfig()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{localized('Oops!')}</Text>
      <Text style={styles.subtitle}>
        {localized("It looks like you don't have an account")}
      </Text>
      <View
        style={{
          width: '100%',
          justifyContent: 'center',
        }}>
        <Button
          containerStyle={styles.signupContainer}
          style={styles.signupText}
          onPress={() => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Onboarding', params: { user } }],
            })
          }}>
          {localized('Sign Up')}
        </Button>
        <Button
          containerStyle={styles.loginContainer}
          style={styles.loginText}
          onPress={() => {
            auth()
              .currentUser.delete()
              .then(() =>
                navigation.reset({
                  index: 1,
                  routes: [
                    { name: 'Welcome' },
                    {
                      name: 'AuthOptions',
                      params: {
                        isSigningUp: false,
                      },
                    },
                  ],
                }),
              )
          }}>
          {localized('Try with another account')}
        </Button>
      </View>
    </View>
  )
}

export default AccountNotFoundScreeen
