import { StyleSheet } from 'react-native'
import { Platform } from 'react-native'

const dynamicStyles = (theme, colorScheme) => {
  const colorSet = theme.colors[colorScheme]
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
      backgroundColor: colorSet.primaryBackground,
    },
    title: {
      fontSize: 30,
      fontWeight: 'bold',
      color: colorSet.primaryForeground,
      marginTop: 25,
      marginBottom: 0,
      alignSelf: 'stretch',
      textAlign: 'left',
      marginLeft: 35,
      top: 0,
    },
    subtitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colorSet.primaryForeground,
      marginTop: 20,
      marginBottom: 20,
      textAlign: 'left',
    },
    signupContainer: {
      width: '70%',
      backgroundColor: colorSet.primaryForeground,
      borderRadius: 25,
      padding: 10,
      marginTop: 30,
      alignSelf: 'center',
      justifyContent: 'center',
      height: 48,
    },
    signupText: {
      color: colorSet.primaryBackground,
    },
    loginContainer: {
      justifyContent: 'center',
      width: '70%',
      backgroundColor: colorSet.primaryBackground,
      borderRadius: 25,
      borderWidth: Platform.OS === 'ios' ? 0.5 : 1.0,
      borderColor: colorSet.primaryForeground,
      padding: 10,
      marginTop: 20,
      alignSelf: 'center',
      height: 45,
    },
    loginText: {
      color: colorSet.primaryForeground,
    },
  })
}

export default dynamicStyles
