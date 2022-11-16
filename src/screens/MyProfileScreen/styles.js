import { StyleSheet, Platform, Dimensions } from 'react-native'

const { height } = Dimensions.get('window')
const imageSize = height * 0.14
const photoIconSize = imageSize * 0.27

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
      fontSize: 32,
      fontWeight: 'bold',
      // marginRight: 10,
      color: theme.colors[appearance].primaryText,
      padding: 10,
    },
    optionView: {
      width: '100%',
      marginVertical: 9,
      paddingHorizontal: 24,
      flexDirection: 'row',
      height: 96,
      width: '100%',
      justifyContent: 'space-between',
      borderBottomWidth: 1,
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
    buttonContainer: {
      height: '100%',
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    button: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors[appearance].primaryForeground,
      width: 48,
      height: 48,
      borderRadius: 48,
      marginBottom: 16,
    },
    buttonIcon: {
      width: 24,
      height: 24,
      tintColor: 'white',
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
    image: {
      width: '100%',
      height: '100%',
    },
    imageBlock: {
      flex: 2,
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    imageContainer: {
      height: imageSize,
      width: imageSize,
      borderRadius: imageSize,
      shadowColor: '#006',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      overflow: 'hidden',
    },
    editIcon: {
      width: 16,
      height: 16,
      tintColor: 'white',
    },
    editButton: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#d6d6d6',
      opacity: 0.8,
      zIndex: 2,
      marginTop: imageSize * 0.77,
      marginLeft: -imageSize * 0.29,
      width: photoIconSize,
      height: photoIconSize,
      borderRadius: photoIconSize,
    },
    slide: {
      padding: 16,
    },
    slideTitle: {
      fontSize: 24,
      width: '100%',
      textAlign: 'center',
      marginBottom: 16,
    },
    slideText: {
      fontSize: 16,
    },
  })
}

export default dynamicStyles
