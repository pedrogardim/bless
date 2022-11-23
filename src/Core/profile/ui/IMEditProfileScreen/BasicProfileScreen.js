import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import dynamicStyles from './styles'

import ActionSheet from 'react-native-actionsheet'
import DatePicker from 'react-native-date-picker'
import PhotoSelector from '../../../../components/PhotoSelector'

export default function BasicProfileScreen({
  route,
  navigation,
  formData,
  onFormChange,
}) {
  const { theme, appearance } = useTheme()
  const { localized } = useTranslations()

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
          onChangeText={t => onFormChange(key, fn ? fn(t) : t)}
          value={formData[key]}
          multiline={multiline}
          maxLength={maxLength}
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={styles.placeholderTextColor}
          underlineColorAndroid="transparent"
          autoCorrect={false}
          spellCheck={false}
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

  const renderSelectField = ({ title, options, key }) => {
    const actionSheetRef = React.createRef()
    return (
      <View key={key}>
        <View style={styles.settingsTitleContainer}>
          <Text style={styles.settingsTitle}>{title}</Text>
        </View>
        <TouchableOpacity
          style={styles.inputContainer}
          onPress={() => actionSheetRef.current.show()}>
          <Text style={styles.text}>{localized(formData[key])}</Text>
          <ActionSheet
            ref={actionSheetRef}
            title={title}
            options={[...options.map(e => localized(e)), localized('Cancel')]}
            cancelButtonIndex={options.length}
            onPress={i => i < options.length && onFormChange(key, options[i])}
          />
        </TouchableOpacity>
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
            placeholder: localized('My name is'),
            title: localized('Nome'),
          })}
          {renderFormDateTextInput({
            title: localized('Data de nascimento'),
            key: 'birthday',
          })}
          {renderFormTextInput({
            key: 'place',
            maxLength: 24,
            placeholder: localized('City, state, neighborhood'),
            title: localized('I live in'),
          })}
          {renderSelectField({
            key: 'gender',
            options: ['male', 'female'],
            title: localized('I am'),
          })}
          {renderFormTextInput({
            key: 'height',
            maxLength: 3,
            placeholder: localized('My height'),
            keyboardType: 'number-pad',
            title: localized('Height'),
            suffix: 'cm',
            fn: x => (parseInt(x) > 230 ? '230' : x),
          })}
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </View>
  )
}
