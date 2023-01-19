import React, { useState } from 'react'

import { createStackNavigator } from '@react-navigation/stack'
import { useSelector, useDispatch } from 'react-redux'

import { useTheme } from 'dopenative'

import { firebase } from '../../../../Core/api/firebase/config'
import { useOnboardingConfig } from '../../hooks/useOnboardingConfig'
import { setUserData } from '../../../onboarding/redux/auth'
import { TNTouchableIcon } from '../../../truly-native'

import ConditionsScreen from '../../components/ConditionsScreen/ConditionsScreen'
import InputScreen from '../../components/InputScreen/InputScreen'

const Stack = createStackNavigator()

const OnboardingScreen = ({ navigation, route }) => {
  const { config } = useOnboardingConfig()
  const currentUser = useSelector(state => state.auth.user)
  const { theme, appearance } = useTheme()

  const dispatch = useDispatch()

  const [inputFields, setInputFields] = useState(route.params.user)
  const [loading, setLoading] = useState(false)

  const onRegister = async () => {
    const userRef = firebase.firestore().collection('users').doc(currentUser.id)
    const tempUser = currentUser

    const userSettings = {
      distance_radius: 'unlimited',
      gender_preference: inputFields.gender === 'male' ? 'female' : 'male',
      show_me: true,
    }

    const dataToChange = { ...inputFields, settings: userSettings }

    setLoading(true)
    // optimistically update the UI
    dispatch(setUserData({ user: { ...currentUser, ...dataToChange } }))
    userRef
      .update(dataToChange)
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

  const toNextScreen = ({ screen, index, navigation }) => {
    console.log(config.onboardingSteps.length, index + 1)
    config.onboardingSteps.length === index + 1
      ? onRegister()
      : navigation.navigate(config.onboardingSteps[index + 1].key)
  }

  const onChangeInputFields = (key, text) => {
    setInputFields(prevFields => ({
      ...prevFields,
      [key]: text,
    }))
  }

  return (
    <Stack.Navigator initialRouteName="conditions">
      {config.onboardingSteps.map((screen, index) => (
        <Stack.Screen
          name={screen.key}
          key={screen.key}
          options={({ navigation }) => ({
            headerLeft: () =>
              screen.key !== 'conditions' && (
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
          {props =>
            screen.key === 'conditions' ? (
              <ConditionsScreen {...props} screen={screen} index={index} />
            ) : (
              <InputScreen
                {...props}
                screen={screen}
                index={index}
                toNextScreen={toNextScreen}
                value={inputFields[screen.key]}
                onChangeInputFields={onChangeInputFields}
              />
            )
          }
        </Stack.Screen>
      ))}
    </Stack.Navigator>
  )
}

export default OnboardingScreen
