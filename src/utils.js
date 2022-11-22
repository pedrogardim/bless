import { AsyncStorage } from 'react-native'

const AWARE_CAN_UNDO_SWIPE = 'AWARE_CAN_UNDO_SWIPE'

export const isDatingProfileCompleteForUser = user => {
  return (
    user.photos &&
    user.photos.length > 0 &&
    user.age &&
    user.bio &&
    user.school &&
    user.name
  )
}

export const getUserAwareCanUndoAsync = async () => {
  const isUserAware = await AsyncStorage.getItem(AWARE_CAN_UNDO_SWIPE)

  if (isUserAware !== null) {
    return true
  } else {
    await AsyncStorage.setItem(AWARE_CAN_UNDO_SWIPE, 'true')

    return false
  }
}

export const birthdayToYearAge = date => {
  const timestamp = date.getTime ? date.getTime() : date.seconds * 1000
  const age = new Date(new Date().getTime() - timestamp)
  return Math.abs(age.getUTCFullYear() - 1970)
}
