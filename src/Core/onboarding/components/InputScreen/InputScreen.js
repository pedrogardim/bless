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

  const [errorMessage, setErrorMessage] = useState(null)
  const [hasBeenEdited, setHasBeenEdited] = useState(false)

  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const { localized } = useTranslations()

  const { key, type } = screen

  const checkValidity = () => {
    let errorMessage = null
    if (!value) {
      errorMessage = localized('This field cannot be empty')
      return { isValid: !errorMessage, error: errorMessage }
    }
    if (key === 'name' || key === 'place') {
      if (value.length < 3) {
        errorMessage = localized(`The ${key} you inserted is too short`)
      }
      if (value.length >= 25) {
        errorMessage = localized(`The ${key} you inserted is too long`)
      }
    }
    if (key === 'faithdescription') {
      if (value.length <= 3) {
        errorMessage = localized('The description you inserted is too short')
      }
      if (value.length > 40) {
        errorMessage = localized('The description you inserted is too long')
      }
    }
    if (key === 'photos' && value.length === 0) {
      errorMessage = localized('Please, choose at least one photo')
    }
    if (key === 'birthday') {
      let isUnder18 =
        value > new Date(new Date().setFullYear(new Date().getFullYear() - 18))
      if (isUnder18)
        errorMessage = localized('Only users over 18 can use Bless')
    }
    return { isValid: !errorMessage, error: errorMessage }
  }

  const handleButtonPress = () => {
    const { isValid, error } = checkValidity()

    if (isValid) toNextScreen({ screen, index, navigation })
    else setErrorMessage(error)
  }

  const handleInputChange = value => {
    setErrorMessage(null)
    onChangeInputFields(key, value)
  }

  let content = null

  if (type === 'text')
    content = (
      <TextInput
        autoFocus
        style={styles.InputContainer}
        placeholder={screen.placeholder}
        placeholderTextColor="#aaaaaa"
        onBlur={() => setHasBeenEdited(true)}
        onChangeText={handleInputChange}
        value={value}
        underlineColorAndroid="transparent"
        autoCorrect={false}
        spellCheck={false}
      />
    )

  if (type === 'gender')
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

  if (type === 'date')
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

  if (type === 'photo')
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
      {errorMessage && (
        <View style={styles.fieldDescriptionContainer}>
          <Text style={styles.invalidText}>{errorMessage}</Text>
        </View>
      )}
      <Button
        //disabled={!checkValidity(key)}
        containerStyle={{
          ...(checkValidity().isValid
            ? styles.buttonContainer
            : styles.unselectedButtonContainer),
          marginTop: 32,
        }}
        style={
          checkValidity().isValid
            ? styles.buttonText
            : styles.unselectedButtonText
        }
        onPress={handleButtonPress}>
        {localized('Next')}
      </Button>
    </View>
  )
}

export default InputScreen
