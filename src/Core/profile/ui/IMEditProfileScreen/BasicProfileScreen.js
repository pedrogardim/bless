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

import DatePicker from 'react-native-date-picker'
import PhotoSelector from '../../../../components/PhotoSelector'

import { TNTouchableIcon } from '../../../../Core/truly-native'

export default function BasicProfileScreen({
  route,
  navigation,
  formData,
  onFormChange,
}) {
  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()
  const authManager = useAuth()

  const styles = dynamicStyles(theme, appearance)

  const [datePickerOpen, setDatePickerOpen] = useState(false)

  const renderFormTextInput = ({
    title,
    placeholder,
    key,
    multiline,
    maxLength,
    keyboardType,
    suffix,
    fn,
  }) => (
    <View>
      <View style={styles.settingsTitleContainer}>
        <Text style={styles.settingsTitle}>{title}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.text}
          onChangeText={t => {
            onFormChange(key, fn ? fn(t) : t)
            //console.log(key, fn ? fn(t) : t, typeof t, formData[key])
          }}
          value={formData[key]}
          multiline={multiline}
          maxLength={maxLength}
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={styles.placeholderTextColor}
          underlineColorAndroid="transparent"
        />
        {suffix && <Text style={[styles.text, { flex: 0 }]}>{suffix}</Text>}
      </View>
    </View>
  )

  const renderFormDateTextInput = ({ title, key }) => {
    const date = formData[key].seconds
      ? new Date(formData[key].seconds * 1000)
      : formData[key]
    return (
      <View>
        <View style={styles.settingsTitleContainer}>
          <Text style={styles.settingsTitle}>{title}</Text>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.text}
            onFocus={e => {
              setDatePickerOpen(true)
              e.target.blur()
            }}
            value={
              date
                ? date.getDate() +
                  '/' +
                  (date.getMonth() + 1) +
                  '/' +
                  date.getFullYear()
                : ''
            }
          />
          <DatePicker
            modal
            open={datePickerOpen}
            locale={'pt'}
            date={date || new Date()}
            mode="date"
            onConfirm={date => {
              setDatePickerOpen(false)
              onFormChange(key, date)
            }}
            onCancel={() => {
              setDatePickerOpen(false)
            }}
          />
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.container}>
        <KeyboardAwareScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 128 }}>
          <PhotoSelector
            onChangeInputFields={photos => onFormChange('photos', photos)}
          />
          {renderFormTextInput({
            key: 'name',
            maxLength: 24,
            placeholder: 'Meu nome',
            title: 'Nome',
          })}
          {renderFormDateTextInput({
            title: 'Data de nascimento',
            key: 'birthday',
          })}
          {renderFormTextInput({
            key: 'place',
            maxLength: 24,
            placeholder: 'Cidade, estado, bairro...',
            title: 'Sou de',
          })}
          {renderFormTextInput({
            key: 'height',
            maxLength: 3,
            placeholder: 'Minha altura',
            keyboardType: 'number-pad',
            title: 'Altura',
            suffix: 'cm',
            fn: x => (parseInt(x) > 230 ? '230' : x),
          })}

          {/* index < totalLen - 1 && <View style={styles.divider} /> */}
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </View>
  )
}
