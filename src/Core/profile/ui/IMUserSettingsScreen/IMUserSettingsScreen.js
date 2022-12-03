import React, { useCallback, useLayoutEffect, useState } from 'react'
import { BackHandler, Alert, View, Text, Switch, TouchableOpacity } from 'react-native'
import TextButton from 'react-native-button'
import ActionSheet from 'react-native-actionsheet'
import Button from 'react-native-button'
import Slider from 'react-native-slider'
import { useDispatch } from 'react-redux'
import { useFocusEffect } from '@react-navigation/core'
import { useTheme, useTranslations } from 'dopenative'
import { setUserData, logout } from '../../../onboarding/redux/auth'
import { updateUser } from '../../../users'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useCurrentUser } from '../../../onboarding'
import { useAuth } from '../../../onboarding/hooks/useAuth'
import {
  ErrorCode,
  localizedErrorMessage,
} from '../../../onboarding/api/ErrorCode'
import dynamicStyles from './styles'

export default function IMUserSettingsScreen(props) {
  const { navigation, route } = props
  let screenTitle = route.params.screenTitle || localized('Settings')

  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const currentUser = useCurrentUser()
  const dispatch = useDispatch()
  const authManager = useAuth()

  const [formData, setFormData] = useState(
    (({
      gender_preference, show_me, distance_radius, push_new_matches_enabled, push_new_messages_enabled
    }) => ({
      gender_preference, show_me, distance_radius, push_new_matches_enabled, push_new_messages_enabled
    }))(currentUser.settings),
  )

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

  const onFormSubmit = () => {
    const newSettings = { ...currentUser.settings, ...formData } || {}
    Object.keys(newSettings).forEach(key =>
      newSettings[key] === undefined ? delete newSettings[key] : {},
    )
    const newUser = { ...currentUser, settings: newSettings }
    updateUser(currentUser.id, newUser)
    dispatch(setUserData({ user: newUser }))
    navigation.goBack()
  }

  const onFormChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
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

  const FormSection = ({ title, children }) =>
    <View key={title}>
      <View
        style={{
          ...styles.settingsTitleContainer,
          height: !title ? 32 : 55,
        }}>
        {title && <Text style={styles.settingsTitle}>{title}</Text>}
      </View>
      <View style={styles.contentContainer}>
        {children}
      </View>
    </View>

  const FormSwitch = ({ label, id }) =>
    <View
      key={id}
      style={[styles.settingsTypeContainer, styles.appSettingsTypeContainer]}>
      <Text style={styles.text}>{label}</Text>
      <Switch
        value={formData[id]}
        onValueChange={(value) => onFormChange(id, value)}
        style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
      />
    </View>

  const FormSelect = ({ label, id, options, displayOptions }) => {
    const opt = displayOptions || options
    const actionSheetRef = React.createRef()
    return (
      <TouchableOpacity
        onPress={() => actionSheetRef.current.show()}
        style={[styles.settingsTypeContainer, styles.appSettingsTypeContainer]}>
        <Text style={styles.text}>{label}</Text>
        <Text style={styles.text}>{localized(opt[options.indexOf(formData[id])])}</Text>
        <ActionSheet
          ref={actionSheetRef}
          title={label}
          options={[...opt.map(e => localized(e)), localized('Cancel')]}
          cancelButtonIndex={opt.length}
          onPress={i => i < options.length && onFormChange(id, options[i])}
        />
      </TouchableOpacity>
    )
  }

  const FormButton = ({ label, onPress, red }) =>
    <FormSection>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.settingsTypeContainer, styles.appSettingsSaveContainer]}>
        <Text
          style={[
            styles.settingsType, !red && styles.text,
          ]}>
          {label}
        </Text>
      </TouchableOpacity>
    </FormSection>


  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 64 }}>
        <FormSection title={localized('DISCOVERY')}>
          <FormSwitch label={localized('Show me on Bless')} id={'show_me'} />
          <FormSelect label={localized('Gender Preference')} id={'gender_preference'} options={['male', 'female', 'all']} />
          <FormSelect
            label={localized('Distance Radius')}
            id={'distance_radius'}
            options={['5', '10', '15', '25', '50', '100', 'unlimited']}
            displayOptions={[
              localized('5 km'),
              localized('10 km'),
              localized('15 km'),
              localized('25 km'),
              localized('50 km'),
              localized('100 km'),
              localized('Unlimited'),
            ]} />
        </FormSection>
        <FormSection title={localized('PUSH NOTIFICATIONS')} >
          <FormSwitch label={localized('New matches')} id={'push_new_matches_enabled'} />
          <FormSwitch label={localized('Messages')} id={'push_new_messages_enabled'} />
        </FormSection>
        <Button
          containerStyle={styles.buttonContainer}
          style={styles.buttonText}
          onPress={onFormSubmit}>
          {localized('Done')}
        </Button>
        <FormButton label={localized('Blocked Users')} onPress={() => navigation.navigate('BlockedUsers')} />
        <FormButton label={localized('Logout')} onPress={onLogout} />
        <FormButton label={localized('Delete account')} onPress={onDeletePrompt} red />

      </KeyboardAwareScrollView>
    </View>
  )
}
