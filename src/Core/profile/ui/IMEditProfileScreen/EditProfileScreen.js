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

import BasicProfileScreen from './BasicProfileScreen'
import MoreAboutMeScreen from './MoreAboutMeScreen'
import InterestsScreen from './InterestsScreen'

const FormTextInput = ({
  title,
  placeholder,
  id,
  multiline,
  maxLength,
  formData,
  onFormChange,
}) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  return (
    <View key={id}>
      <View style={styles.settingsTitleContainer}>
        <Text style={styles.settingsTitle}>{title}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          key={id + 'input'}
          style={[styles.text, multiline && { height: 'auto' }]}
          onChangeText={text => onFormChange(id, text)}
          value={formData[id]}
          multiline={multiline}
          maxLength={maxLength}
          placeholder={placeholder}
          placeholderTextColor={styles.placeholderTextColor}
          underlineColorAndroid="transparent"
          autoCorrect={false}
          spellCheck={false}
        />
      </View>
    </View>
  )
}

const ProfileButton = ({ navigation, formData }) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)

  const birthdayToYearAge = timestamp => {
    const age = new Date(new Date().getTime() - timestamp.seconds * 1000)
    return Math.abs(age.getUTCFullYear() - 1970)
  }
  return (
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
}

const FormButton = ({ title, text, onPress }) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  return (
    <View>
      <View style={styles.settingsTitleContainer}>
        <Text style={styles.settingsTitle}>{title}</Text>
      </View>
      <TouchableOpacity
        style={[styles.inputContainer, styles.formButton]}
        onPress={onPress}>
        <Text
          style={styles.formButtonText}
          numberOfLines={3}
          ellipsizeMode="tail">
          {text}
        </Text>
        <Image
          source={theme.icons.forwardArrow}
          style={styles.formButtonIcon}
        />
      </TouchableOpacity>
    </View>
  )
}

export default EditProfileScreen = ({
  navigation,
  formData,
  onFormChange,
  onFormSubmit,
}) => {
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const { localized } = useTranslations()

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <KeyboardAwareScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 64 }}>
          <ProfileButton navigation={navigation} formData={formData} />
          <FormTextInput
            id="faithdescription"
            maxLength={60}
            placeholder={localized('Evangelical, God is Love 🙌')}
            title={localized('My faith')}
            onFormChange={onFormChange}
            formData={formData}
          />
          <FormTextInput
            id="bio"
            multiline
            maxLength={150}
            placeholder={localized('Say something about you')}
            title={localized('Bio')}
            onFormChange={onFormChange}
            formData={formData}
          />
          <FormTextInput
            id="job"
            maxLength={60}
            placeholder={localized('Company, occupation')}
            title={localized('Job')}
            onFormChange={onFormChange}
            formData={formData}
          />
          <FormButton
            text={
              formData.interests
                ? Object.values(formData.interests)
                  .map(e => localized(e))
                  .join(', ')
                : ''
            }
            onPress={() => navigation.navigate('Interests')}
            title={localized('My interests')}
          />
          <FormButton
            text={
              formData.moreAboutMe
                ? Object.values(formData.moreAboutMe)
                  .flat(1)
                  .map(e => localized(e))
                  .join(', ')
                : ''
            }
            title={localized('More about me')}
            onPress={() => navigation.navigate('MoreAboutMe')}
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
