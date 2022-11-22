import { StyleSheet } from 'react-native'

const styles = (theme, colorScheme) => {
  const colorSet = theme.colors[colorScheme]

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors[colorScheme].grey0,
    },
    profileButtonContainer: {
      height: 100,
      borderRadius: 16,
      margin: 16,
      overflow: 'hidden',
    },
    profileButtonImg: {
      flex: 1,
      height: '100%',
      width: '100%',
      position: 'absolute',
    },
    profileButtonFrontLayer: {
      backgroundColor: '#00000050',
      flex: 1,
      padding: 8,
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
    profileButtonText: {
      color: 'white',
      fontWeight: '500',
    },
    profileButtonTextCont: {
      flex: 1,
      height: '100%',
      justifyContent: 'center',
    },
    profileButtonIcon: {
      height: 20,
      width: 20,
      tintColor: 'white',
    },
    settingsTitleContainer: {
      width: '100%',
      height: 48,
      justifyContent: 'flex-end',
    },
    settingsTitle: {
      color: colorSet.secondaryText,
      paddingLeft: 10,
      fontSize: 14,
      paddingBottom: 6,
      fontWeight: '500',
    },
    inputContainer: {
      justifyContent: 'flex-start',
      alignItems: 'center',
      textAlignVertical: 'top',
      paddingVertical: 12,
      flexDirection: 'row',
      paddingHorizontal: 16,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: colorSet.hairline,
      backgroundColor: colorSet.primaryBackground,
    },
    text: {
      fontSize: 14,
      color: colorSet.primaryText,
      height: '100%',
      flex: 1,
      paddingVertical: 0,
      height: 18,
    },
    formButton: {
      minHeight: 50,
      justifyContent: 'space-between',
    },
    formButtonText: {
      color: colorSet.primaryForeground,
      fontSize: 14,
      height: '100%',
      flex: 1,
      fontWeight: '500',
    },
    formButtonIcon: {
      height: 16,
      width: 16,
      tintColor: colorSet.grey9,
      margin: 4,
    },
    placeholderTextColor: {
      color: colorSet.hairline,
    },
    buttonContainer: {
      width: '70%',
      backgroundColor: colorSet.primaryForeground,
      borderRadius: 25,
      padding: 10,
      marginVertical: 30,
      alignSelf: 'center',
      justifyContent: 'center',
      height: 48,
    },
    buttonText: {
      color: colorSet.primaryBackground,
    },
    deleteButton: {
      marginVertical: 12,
      marginBottom: 50,
      color: theme.colors[colorScheme].red,
      fontWeight: 'bold',
    },
    searchInputContainer: {
      flexDirection: 'row',
      height: 42,
      borderWidth: 1,
      borderColor: colorSet.grey6,
      backgroundColor: colorSet.primaryBackground,
      paddingLeft: 20,
      color: colorSet.primaryText,
      alignSelf: 'stretch',
      marginTop: 8,
      alignItems: 'center',
      borderRadius: 25,
      marginHorizontal: 8,
    },

    searchInputIcon: {
      height: 16,
      width: 16,
      tintColor: colorSet.grey9,
      marginRight: 8,
    },
    searchInput: { flex: 1 },
  })
}

export default styles
