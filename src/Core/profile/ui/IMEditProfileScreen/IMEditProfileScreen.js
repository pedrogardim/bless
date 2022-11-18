import React, { useLayoutEffect, useCallback, useState, useEffect } from 'react'
import { createStackNavigator } from '@react-navigation/stack'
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
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { setUserData } from '../../../onboarding/redux/auth'
import { useAuth } from '../../../onboarding/hooks/useAuth'
import dynamicStyles from './styles'
import { useCurrentUser } from '../../../onboarding'
import { TNTouchableIcon } from '../../../../Core/truly-native'

import BasicProfileScreen from './BasicProfileScreen'

const Stack = createStackNavigator()

export default function IMEditProfileScreen(props) {
  const { route } = props
  const parentNavigation = props.navigation

  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()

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
    (({ faithdescription, bio, name, place, birthday, height, photos }) => ({
      faithdescription,
      bio,
      name,
      place,
      birthday,
      height,
      photos,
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

  const ProfileButton = ({ navigation }) => (
    <TouchableHighlight
      style={styles.profileButtonContainer}
      onPress={() => navigation.navigate('BasicProfile')}>
      <View style={{ flex: 1 }}>
        <Image
          source={{ uri: formData.photos[0] }}
          resizeMode="cover"
          blurRadius={1}
          style={styles.profileButtonImg}
        />
        <View style={styles.profileButtonFrontLayer}>
          <View style={styles.profileButtonTextCont}>
            <Text style={[{ fontSize: 24 }, styles.profileButtonText]}>
              {formData.name}, {birthdayToYearAge(formData.birthday)}
            </Text>
            <Text style={[{ fontSize: 16 }, styles.profileButtonText]}>
              {formData.place}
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
    key,
    multiline,
    maxLength,
  }) => (
    <View key={key}>
      <View style={styles.settingsTitleContainer}>
        <Text style={styles.settingsTitle}>{title}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.text}
          onChangeText={text => onFormChange(key, text)}
          value={formData[key]}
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

  const EditProfileScreen = ({ navigation, route }) => {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.container}>
          <KeyboardAwareScrollView
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 64 }}>
            <ProfileButton navigation={navigation} />
            {renderFormTextInput({
              key: 'faithdescription',
              maxLength: 60,
              placeholder: 'Evangélico, acredito em Deus',
              title: 'Minha fé',
            })}
            {renderFormTextInput({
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
        component={EditProfileScreen}
        options={{
          title: 'Editar Perfil',
          headerLeft: () => (
            <TNTouchableIcon
              imageStyle={{
                tintColor: theme.colors[appearance].primaryForeground,
              }}
              iconSource={theme.icons.backArrow}
              onPress={() => parentNavigation.goBack()}
            />
          ),
        }}
      />
      <Stack.Screen
        name="BasicProfile"
        options={({ navigation }) => ({
          title: 'Perfil Básico',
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
    </Stack.Navigator>
  )
}
