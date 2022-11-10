import { AsyncStorage } from 'react-native'

const AWARE_CAN_UNDO_SWIPE = 'AWARE_CAN_UNDO_SWIPE'

export const isDatingProfileCompleteForUser = user => {
  return (
    user.photos &&
    user.photos.length > 0 &&
    user.age &&
    user.bio &&
    user.school &&
    user.firstName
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
