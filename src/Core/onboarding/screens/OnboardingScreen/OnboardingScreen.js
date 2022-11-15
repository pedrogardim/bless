import { createStackNavigator } from '@react-navigation/stack'
import React, { useState, useEffect, useRef } from 'react'
import Button from 'react-native-button'
import { useSelector, useDispatch } from 'react-redux'
import { useTheme, useTranslations } from 'dopenative'
import {
  NavigationContainer,
  NavigationHelpersContext,
} from '@react-navigation/native'

import { firebase } from '../../../../Core/api/firebase/config'
import { useOnboardingConfig } from '../../hooks/useOnboardingConfig'
import { setUserData } from '../../../onboarding/redux/auth'
import dynamicStyles from './styles'
import {
  Alert,
  Image,
  Keyboard,
  TextInput,
  Text,
  View,
  ScrollView,
} from 'react-native'
import DatePicker from 'react-native-date-picker'
import { TNTouchableIcon } from '../../../truly-native'

import PhotoSelector from '../../../../components/PhotoSelector'

const Stack = createStackNavigator()

const OnboardingScreen = ({ navigation, route }) => {
  const { config } = useOnboardingConfig()
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const currentUser = useSelector(state => state.auth.user)

  const { localized } = useTranslations()

  const dispatch = useDispatch()

  const [inputFields, setInputFields] = useState(route.params.user)
  const [datePickerOpen, setDatePickerOpen] = useState(true)
  const [loading, setLoading] = useState(false)

  const toNextScreen = ({ screen, index, navigation }) => {
    console.log(config.onboardingSteps.length, index + 1)
    config.onboardingSteps.length === index + 1
      ? onRegister()
      : navigation.navigate(config.onboardingSteps[index + 1].key)
  }

  const onRegister = async () => {
    const userRef = firebase.firestore().collection('users').doc(currentUser.id)
    const tempUser = currentUser
    setLoading(true)
    // optimistically update the UI
    dispatch(setUserData({ user: { ...currentUser, ...inputFields } }))
    userRef
      .update(inputFields)
      .then(() => {
        setLoading(false)
        navigation.reset({
          index: 0,
          routes: [
            {
              name: 'MainStack',
            },
          ],
        })
      })
      .catch(error => {
        const { message } = error
        setLoading(false)
        dispatch(setUserData({ user: { ...tempUser } }))
        console.log('upload error', error)
      })
  }

  const renderConditionsScreen = ({ screen, navigation }) => (
    <ScrollView
      contentContainerStyle={styles.scrollStyle}
      style={styles.container}>
      <Text style={styles.title}>{screen.title}</Text>
      {screen.texts.map(e => (
        <View style={styles.textContainer}>
          <Image style={styles.tickIcon} source={theme.icons.tick} />
          <Text style={styles.subTitle}>{e.title}</Text>
          <View style={styles.flexWrap} />
          <Text>{e.text}</Text>
        </View>
      ))}
      <Button
        containerStyle={styles.buttonContainer}
        style={styles.buttonText}
        onPress={() => navigation.navigate('name')}>
        {localized('Accept')}
      </Button>
    </ScrollView>
  )

  const renderInputScreen = ({ screen, index, navigation }) => (
    <View style={styles.container}>
      <Text style={styles.title}>{screen.title}</Text>
      {screen.type === 'text' ? (
        <TextInput
          autoFocus
          key={index?.toString()}
          style={styles.InputContainer}
          placeholder={screen.placeholder}
          placeholderTextColor="#aaaaaa"
          secureTextEntry={screen.secureTextEntry}
          onChangeText={text => onChangeInputFields(text, screen.key)}
          value={inputFields[screen.key]}
          underlineColorAndroid="transparent"
        />
      ) : screen.type === 'gender' ? (
        <>
          {['male', 'female'].map(gender => (
            <Button
              containerStyle={
                inputFields.gender === gender
                  ? styles.secondaryButtonContainer
                  : styles.unselectedButtonContainer
              }
              style={
                inputFields.gender === gender
                  ? styles.secondaryButtonText
                  : styles.unselectedButtonText
              }
              onPress={() => onChangeInputFields(gender, 'gender')}>
              {localized(gender)}
            </Button>
          ))}
        </>
      ) : screen.type === 'date' ? (
        <>
          {/* <Button
            containerStyle={styles.secondaryButtonContainer}
            style={styles.secondaryButtonText}
            onPress={() => setDatePickerOpen(true)}>
            {inputFields[screen.key]
              ? inputFields[screen.key].getDate() +
                '/' +
                (inputFields[screen.key].getMonth() + 1) +
                '/' +
                inputFields[screen.key].getFullYear()
              : localized('Birthday')}
          </Button> */}
          <TextInput
            autoFocus
            key={index?.toString()}
            style={styles.InputContainer}
            onFocus={e => {
              setDatePickerOpen(true)
              e.target.blur()
            }}
            value={
              inputFields[screen.key]
                ? inputFields[screen.key].getDate() +
                  '/' +
                  (inputFields[screen.key].getMonth() + 1) +
                  '/' +
                  inputFields[screen.key].getFullYear()
                : ''
            }
            underlineColorAndroid="transparent"
          />
          <DatePicker
            modal
            open={datePickerOpen}
            locale={'pt'}
            date={
              inputFields[screen.key] ||
              new Date(new Date().setFullYear(new Date().getFullYear() - 18))
            }
            mode="date"
            onConfirm={date => {
              setDatePickerOpen(false)
              onChangeInputFields(date, screen.key)
            }}
            onCancel={() => {
              setDatePickerOpen(false)
            }}
          />
        </>
      ) : screen.type === 'photo' ? (
        <PhotoSelector onboarding onChangeInputFields={onChangeInputFields} />
      ) : (
        <></>
      )}
      <Button
        disabled={!inputFields[screen.key]}
        containerStyle={{
          ...(inputFields[screen.key]
            ? styles.buttonContainer
            : styles.unselectedButtonContainer),
          marginTop: 32,
        }}
        style={
          inputFields[screen.key]
            ? styles.buttonText
            : styles.unselectedButtonText
        }
        onPress={() => toNextScreen({ screen, index, navigation })}>
        {localized('Next')}
      </Button>
    </View>
  )

  const onChangeInputFields = (text, key) => {
    setInputFields(prevFields => ({
      ...prevFields,
      [key]: text,
    }))
  }

  const renderScreen = props =>
    props.screen.key === 'conditions'
      ? renderConditionsScreen(props)
      : renderInputScreen(props)

  return (
    <Stack.Navigator
      initialRouteName="conditions"
      screenOptions={({ navigation }) => ({
        headerLeft: () => (
          <TNTouchableIcon
            imageStyle={{
              tintColor: theme.colors[appearance].primaryForeground,
            }}
            iconSource={theme.icons.backArrow}
            onPress={() => navigation.goBack()}
          />
        ),
        title: null,
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
      })}>
      {config.onboardingSteps.map((screen, index) => (
        <Stack.Screen name={screen.key}>
          {props => renderScreen({ ...props, screen, index })}
        </Stack.Screen>
      ))}
    </Stack.Navigator>
  )
}

export default OnboardingScreen
