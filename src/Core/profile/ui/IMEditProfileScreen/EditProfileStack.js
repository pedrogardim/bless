import React, { useCallback, useState } from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import {
  BackHandler,
  View,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native'
import Button from 'react-native-button'
import { useDispatch } from 'react-redux'
import { useTheme, useTranslations } from 'dopenative'
import TextButton from 'react-native-button'
import { useFocusEffect } from '@react-navigation/core'
import { updateUser } from '../../../users'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { setUserData } from '../../../onboarding/redux/auth'
import dynamicStyles from './styles'
import { useCurrentUser } from '../../../onboarding'
import { TNTouchableIcon } from '../../../truly-native'

import EditProfileScreen from './EditProfileScreen'
import BasicProfileScreen from './BasicProfileScreen'
import MoreAboutMeScreen from './MoreAboutMeScreen'
import InterestsScreen from './InterestsScreen'

const Stack = createStackNavigator()

export default function EditProfileStack(props) {
  const { route } = props
  const parentNavigation = props.navigation

  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()

  const currentUser = useCurrentUser()
  const dispatch = useDispatch()

  const onComplete = route.params.onComplete

  const [formData, setFormData] = useState(
    (({
      faithdescription,
      bio,
      name,
      place,
      birthday,
      height,
      photos,
      gender,
      moreAboutMe,
      interests,
      job,
    }) => ({
      faithdescription,
      bio,
      name,
      place,
      birthday,
      height,
      photos,
      gender,
      moreAboutMe,
      interests,
      job,
    }))(currentUser),
  )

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

  const onFormSubmit = async () => {
    const newUser = { ...currentUser, ...formData }
    Object.keys(newUser).forEach(key =>
      newUser[key] === undefined ? delete newUser[key] : {},
    )
    await updateUser(currentUser.id, newUser)
    dispatch(setUserData({ user: newUser }))
    parentNavigation.goBack()
    if (onComplete) {
      onComplete()
    }
  }

  const onFormChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  return (
    <Stack.Navigator
      initialRouteName="EditProfile"
      screenOptions={{
        headerRight: () => (
          <TextButton style={{ marginRight: 12 }} onPress={onFormSubmit}>
            {localized('Done')}
          </TextButton>
        ),
      }}>
      <Stack.Screen
        name="EditProfile"
        options={{
          title: localized('Editar Perfil'),
          headerLeft: () => (
            <TNTouchableIcon
              imageStyle={{
                tintColor: theme.colors[appearance].primaryForeground,
              }}
              iconSource={theme.icons.backArrow}
              onPress={() => parentNavigation.goBack()}
            />
          ),
        }}>
        {props => (
          <EditProfileScreen
            formData={formData}
            onFormChange={onFormChange}
            onFormSubmit={onFormSubmit}
            {...props}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="BasicProfile"
        options={({ navigation }) => ({
          title: localized('Basic Profile'),
          headerLeft: () => (
            <TNTouchableIcon
              imageStyle={{
                tintColor: theme.colors[appearance].primaryForeground,
              }}
              iconSource={theme.icons.backArrow}
              onPress={() => navigation.goBack()}
            />
          ),
        })}>
        {props => (
          <BasicProfileScreen
            formData={formData}
            onFormChange={onFormChange}
            {...props}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="MoreAboutMe"
        options={({ navigation }) => ({
          title: 'Mais sobre mim',
          headerLeft: () => (
            <TNTouchableIcon
              imageStyle={{
                tintColor: theme.colors[appearance].primaryForeground,
              }}
              iconSource={theme.icons.backArrow}
              onPress={() => navigation.goBack()}
            />
          ),
        })}>
        {props => (
          <MoreAboutMeScreen
            formData={formData}
            setFormData={setFormData}
            {...props}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="Interests"
        options={({ navigation }) => ({
          title: localized('My interests'),
          headerLeft: () => (
            <TNTouchableIcon
              imageStyle={{
                tintColor: theme.colors[appearance].primaryForeground,
              }}
              iconSource={theme.icons.backArrow}
              onPress={() => navigation.goBack()}
            />
          ),
        })}>
        {props => (
          <InterestsScreen
            formData={formData}
            setFormData={setFormData}
            {...props}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}
