import React, { useCallback, useLayoutEffect, useState } from 'react'
import { BackHandler, Alert } from 'react-native'
import TextButton from 'react-native-button'
import { useDispatch } from 'react-redux'
import { useFocusEffect } from '@react-navigation/core'
import { useTheme, useTranslations } from 'dopenative'
import { setUserData, logout } from '../../../onboarding/redux/auth'
import { updateUser } from '../../../users'
import IMFormComponent from '../IMFormComponent/IMFormComponent'
import { useCurrentUser } from '../../../onboarding'
import { useAuth } from '../../../onboarding/hooks/useAuth'
import {
  ErrorCode,
  localizedErrorMessage,
} from '../../../onboarding/api/ErrorCode'

export default function IMUserSettingsScreen(props) {
  const { navigation, route } = props
  let screenTitle = route.params.screenTitle || localized('Settings')

  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const currentUser = useCurrentUser()
  const dispatch = useDispatch()
  const authManager = useAuth()

  const form = route.params.form
  const initialValuesDict = currentUser.settings || {}

  // const [form] = useState(props.form);
  const [alteredFormDict, setAlteredFormDict] = useState({})

  useLayoutEffect(() => {
    const colorSet = theme.colors[appearance]
    navigation.setOptions({
      headerTitle: screenTitle,
      headerStyle: {
        backgroundColor: colorSet.primaryBackground,
      },
      headerTintColor: colorSet.primaryText,
      headerRight: () => (
        <TextButton style={{ marginRight: 12 }} onPress={onFormSubmit}>
          {localized('Done')}
        </TextButton>
      ),
    })
  }, [])

  useFocusEffect(
    useCallback(() => {
      BackHandler.addEventListener(
        'hardwareBackPress',
        onBackButtonPressAndroid,
      )
      return () => {
        BackHandler.removeEventListener(
          'hardwareBackPress',
          onBackButtonPressAndroid,
        )
      }
    }, []),
  )

  const onBackButtonPressAndroid = () => {
    navigation.goBack()
    return true
  }

  const onFormSubmit = () => {
    var newSettings = currentUser.settings || {}

    form.sections.forEach(section => {
      section.fields.forEach(field => {
        const newValue = alteredFormDict[field.key]
        if (newValue != null) {
          newSettings[field.key] = alteredFormDict[field.key]
        }
      })
    })

    let newUser = { ...currentUser, settings: newSettings }
    updateUser(currentUser.id, newUser)
    dispatch(setUserData({ user: newUser }))
    navigation.goBack()
  }

  const onLogout = () => {
    authManager?.logout(currentUser)
    dispatch(logout())
    navigation.navigate('LoadScreen')
  }

  const onDeletePrompt = () => {
    Alert.alert(
      localized('Confirmation'),
      localized(
        'Are you sure you want to remove your account? This will delete all your data and the action is not reversible.',
      ),
      [
        {
          text: localized('Cancel'),
        },
        {
          text: localized('Yes'),
          onPress: onDeleteAccount,
        },
      ],
      {
        cancelable: false,
      },
    )
  }

  const onDeleteAccount = () => {
    authManager.deleteUser(currentUser?.id, response => {
      if (response.success) {
        Alert.alert(
          localized('Success'),
          localized('Successfully deleted account'),
        )
        navigation.reset({
          index: 0,
          routes: [
            {
              name: 'LoadScreen',
            },
          ],
        })

        return
      }
      if (response.error === ErrorCode.requiresRecentLogin) {
        Alert.alert(
          localized(localized('Error')),
          localized(localizedErrorMessage(response.error, localized)),
        )
        console.log(response)
        return
      }
      Alert.alert(
        localized(localized('Error')),
        localized(localized('We were not able to delete your account')),
      )
    })
  }

  const onFormChange = alteredFormDict => {
    setAlteredFormDict(alteredFormDict)
  }

  const onFormButtonPress = buttonField => {
    buttonField.key === 'savebutton'
      ? onFormSubmit()
      : buttonField.key === 'blockedusers'
        ? navigation.navigate('BlockedUsers')
        : buttonField.key === 'logout'
          ? onLogout()
          : buttonField.key === 'deleteaccount'
            ? onDeletePrompt()
            : ''
  }

  return (
    <IMFormComponent
      form={form}
      initialValuesDict={initialValuesDict}
      onFormChange={onFormChange}
      navigation={navigation}
      onFormButtonPress={onFormButtonPress}
    />
  )
}
