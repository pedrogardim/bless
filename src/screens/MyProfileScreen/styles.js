import { StyleSheet, Platform, Dimensions } from 'react-native'

const dynamicStyles = (theme, appearance) => {
  return StyleSheet.create({
    MainContainer: {
      flex: 1,
      backgroundColor: theme.colors[appearance].primaryBackground,
    },
    safeAreaContainer: {
      flex: 1,
      backgroundColor: theme.colors[appearance].primaryBackground,
    },
    body: {
      width: '100%',
    },
    photoView: {
      top: Platform.OS === 'ios' ? '4%' : '1%',
      width: 146,
      height: 146,
      borderRadius: 73,
      backgroundColor: 'grey',
      overflow: 'hidden',
      alignSelf: 'center',
    },
    profilePictureContainer: {
      marginTop: 30,
    },
    nameView: {
      width: '100%',
      marginTop: -10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    name: {
      fontSize: 21,
      fontWeight: 'bold',
      // marginRight: 10,
      color: theme.colors[appearance].primaryText,
      padding: 10,
    },
    optionView: {
      width: '100%',
      marginVertical: 9,
      paddingHorizontal: 12,
      flexDirection: 'row',
    },

    iconView: {
      flex: 0.2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    textView: {
      flex: 0.8,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    textLabel: {
      fontSize: 16,
      color: theme.colors[appearance].primaryText,
    },
    logoutView: {
      width: '92%',
      marginTop: 20,
      marginBottom: 50,
      marginHorizontal: 12,
      padding: 10,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors[appearance].grey0,
      justifyContent: 'center',
      alignItems: 'center',
    },
  })
}

export default dynamicStyles
