import React, { useState } from 'react'
import { TextInput, Text, View } from 'react-native'

import { useTheme, useTranslations } from 'dopenative'
import Button from 'react-native-button'
import PhotoSelector from '../../../../components/PhotoSelector'
import DatePicker from 'react-native-date-picker'

import dynamicStyles from './styles'

function InputScreen({
  screen,
  navigation,
  toNextScreen,
  value,
  index,
  onChangeInputFields,
}) {
  const [datePickerOpen, setDatePickerOpen] = useState(true)
  const [hasBeenEdited, setHasBeenEdited] = useState(false)

  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const { localized } = useTranslations()

  const { key } = screen

  let content = null

  const isFieldValid = () => {
    if (!value) return false
    if (key === 'name' || key === 'place') {
      return /^[a-zA-Z '.-]{3,25}$/.test(value)
    }
    if (key === 'faithdescription') {
      return /^.{1,35}$/.test(value)
    }
    if (key === 'photos') {
      return value.length > 0
    }
    if (key === 'birthday') {
      return (
        value <= new Date(new Date().setFullYear(new Date().getFullYear() - 18))
      )
    }
    return true
  }

  const handleButtonPress = () => {
    if (isFieldValid()) toNextScreen({ screen, index, navigation })
    else {
      setHasBeenEdited(true)
    }
  }

  const handleInputChange = value => {
    onChangeInputFields(key, value)
    if (screen.type === 'text' && value.length < 4) return
    setHasBeenEdited(true)
  }

  if (screen.type === 'text')
    content = (
      <TextInput
        autoFocus
        style={styles.InputContainer}
        placeholder={screen.placeholder}
        placeholderTextColor="#aaaaaa"
        secureTextEntry={screen.secureTextEntry}
        onBlur={() => setHasBeenEdited(true)}
        onChangeText={handleInputChange}
        value={value}
        underlineColorAndroid="transparent"
        autoCorrect={false}
        spellCheck={false}
      />
    )

  if (screen.type === 'gender')
    content = ['male', 'female'].map(gender => (
      <Button
        containerStyle={
          value === gender
            ? styles.secondaryButtonContainer
            : styles.unselectedButtonContainer
        }
        style={
          value === gender
            ? styles.secondaryButtonText
            : styles.unselectedButtonText
        }
        onPress={() => handleInputChange(gender)}>
        {localized(gender)}
      </Button>
    ))

  if (screen.type === 'date')
    content = (
      <>
        <TextInput
          autoFocus
          style={styles.InputContainer}
          onFocus={e => {
            setDatePickerOpen(true)
            e.target.blur()
          }}
          value={
            value
              ? value.getDate() +
                '/' +
                (value.getMonth() + 1) +
                '/' +
                value.getFullYear()
              : ''
          }
          underlineColorAndroid="transparent"
        />
        <DatePicker
          modal
          open={datePickerOpen}
          locale={'pt'}
          date={
            (value && value.seconds ? new Date(value * 1000) : value) ||
            new Date(new Date().setFullYear(new Date().getFullYear() - 18))
          }
          mode="date"
          onConfirm={date => {
            setDatePickerOpen(false)
            handleInputChange(date)
          }}
          onCancel={() => {
            setDatePickerOpen(false)
          }}
        />
      </>
    )

  if (screen.type === 'photo')
    content = <PhotoSelector onboarding onChange={handleInputChange} />

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{screen.title}</Text>
      {content}
      {screen.description && (
        <View style={styles.fieldDescriptionContainer}>
          <Text style={styles.fieldDescriptionText}>{screen.description}</Text>
        </View>
      )}
      {!isFieldValid() && hasBeenEdited && screen.invalidText && (
        <View style={styles.fieldDescriptionContainer}>
          <Text style={styles.invalidText}>{screen.invalidText}</Text>
        </View>
      )}
      <Button
        //disabled={!isFieldValid(key)}
        containerStyle={{
          ...(isFieldValid(key)
            ? styles.buttonContainer
            : styles.unselectedButtonContainer),
          marginTop: 32,
        }}
        style={
          isFieldValid(key) ? styles.buttonText : styles.unselectedButtonText
        }
        onPress={handleButtonPress}>
        {localized('Next')}
      </Button>
    </View>
  )
}

export default InputScreen
