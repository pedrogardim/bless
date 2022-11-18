import React, { useLayoutEffect, useCallback, useState, useEffect } from 'react'
import {
  BackHandler,
  Alert,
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
import IMFormComponent from '../IMFormComponent/IMFormComponent'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { setUserData } from '../../../onboarding/redux/auth'
import { useAuth } from '../../../onboarding/hooks/useAuth'
import {
  ErrorCode,
  localizedErrorMessage,
} from '../../../onboarding/api/ErrorCode'
import dynamicStyles from './styles'
import { useCurrentUser } from '../../../onboarding'

export default function IMEditProfileScreen(props) {
  const { navigation, route } = props
  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()
  const authManager = useAuth()

  let screenTitle = route.params.screenTitle

  const birthdayToYearAge = timestamp => {
    const age = new Date(new Date().getTime() - timestamp.seconds * 1000)
    return Math.abs(age.getUTCFullYear() - 1970)
  }

  const currentUser = useCurrentUser()
  const dispatch = useDispatch()
  const styles = dynamicStyles(theme, appearance)

  const form = route.params.form
  const onComplete = route.params.onComplete

  const [formData, setFormData] = useState(
    (({ faithdescription, bio }) => ({ faithdescription, bio }))(currentUser),
  )

  useEffect(() => {
    console.log(formData)
  }, [formData])

  useLayoutEffect(() => {
    const colorSet = theme.colors[appearance]
    navigation.setOptions({
      headerTitle: screenTitle,
      headerRight: () => (
        <TextButton style={{ marginRight: 12 }} onPress={onFormSubmit}>
          {localized('Done')}
        </TextButton>
      ),
      headerStyle: {
        backgroundColor: colorSet.primaryBackground,
      },
      headerTintColor: colorSet.primaryText,
    })
  }, [formData])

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
    await updateUser(currentUser.id, newUser)
    dispatch(setUserData({ user: newUser }))
    navigation.goBack()
    if (onComplete) {
      onComplete()
    }
  }

  const onFormChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const ProfileButton = ({}) => (
    <TouchableHighlight
      style={styles.profileButtonContainer}
      onPress={() => alert('Pressed!')}>
      <View style={{ flex: 1 }}>
        <Image
          source={{ uri: currentUser.photos[0] }}
          resizeMode="cover"
          blurRadius={1}
          style={styles.profileButtonImg}
        />
        <View style={styles.profileButtonFrontLayer}>
          <View style={styles.profileButtonTextCont}>
            <Text style={[{ fontSize: 24 }, styles.profileButtonText]}>
              {currentUser.name}, {birthdayToYearAge(currentUser.birthday)}
            </Text>
            <Text style={[{ fontSize: 16 }, styles.profileButtonText]}>
              {currentUser.place}
            </Text>
          </View>
          <Image
            source={theme.icons.forwardArrow}
            style={styles.profileButtonIcon}
          />
        </View>
      </View>
    </TouchableHighlight>
  )

  const renderFormTextInput = ({
    title,
    placeholder,
    id,
    multiline,
    maxLength,
  }) => (
    <View>
      <View style={styles.settingsTitleContainer}>
        <Text style={styles.settingsTitle}>{title}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.text}
          onChangeText={text => onFormChange(id, text)}
          value={formData[id]}
          multiline={multiline}
          maxLength={maxLength}
          placeholder={placeholder}
          placeholderTextColor={styles.placeholderTextColor}
          underlineColorAndroid="transparent"
        />
      </View>
    </View>
  )

  const FormButton = ({ title, text, onPress }) => (
    <View>
      <View style={styles.settingsTitleContainer}>
        <Text style={styles.settingsTitle}>{title}</Text>
      </View>
      <TouchableOpacity
        style={[styles.inputContainer, styles.formButton]}
        onPress={onPress}>
        <Text style={styles.text} numberOfLines={3} ellipsizeMode="tail">
          {text}
        </Text>
        <Image
          source={theme.icons.forwardArrow}
          style={styles.formButtonIcon}
        />
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <KeyboardAwareScrollView style={styles.container}>
          <ProfileButton />
          {renderFormTextInput({
            id: 'faithdescription',
            key: 'faithdescription',
            maxLength: 60,
            placeholder: 'Evangélico, acredito em Deus',
            title: 'Minha fé',
          })}
          {renderFormTextInput({
            id: 'bio',
            key: 'bio',
            multiline: true,
            maxLength: 150,
            placeholder: 'Diga algo sobre você...',
            title: 'Bio',
          })}

          <FormButton
            text={
              'Biodjnfj, sfdsojfnsj, kdnfksjdnfksd, nfskjdnfksndfjkdsbighjb, snmfodkajbvodjfn, kdfbjosvdfsdfknf vffdsogsdmgosmfjosn'
            }
            title={'Sobre mim'}
          />
          <FormButton
            text={
              'Biodjnfjsfdsojfnsjkdnfksjdnfksdnfskjdnfksndfjkdsbighjbsnmfodkajbvodjfnkdfbjosvdknf vfjosn'
            }
            title={'Interesses'}
          />

          {/* index < totalLen - 1 && <View style={styles.divider} /> */}

          <Button
            containerStyle={styles.buttonContainer}
            style={styles.buttonText}
            onPress={onFormSubmit}>
            {localized('Done')}
          </Button>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </View>
  )
}
