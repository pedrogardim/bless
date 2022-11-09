import React, { useRef, useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Dimensions,
} from 'react-native'
import { useTheme, useTranslations } from 'dopenative'
import FastImage from 'react-native-fast-image'
import PropTypes from 'prop-types'
import ImagePicker from 'react-native-image-crop-picker'
import Swiper from 'react-native-swiper'

import { firebase } from '../Core/api/firebase/config'
import { storageAPI } from '../Core/media'
import ActionSheet from 'react-native-actionsheet'
import ActivityModal from './ActivityModal'
import { setUserData } from '../Core/onboarding/redux/auth'
import { TNProfilePictureSelector } from '../Core/truly-native'

const PhotoSelector = props => {
  const { localized } = useTranslations()
  const { theme, appearance } = useTheme()
  const styles = dynamicStyles(theme, appearance)
  const currentUser = useSelector(state => state.auth.user)

  const [myphotos, setMyphotos] = useState([])
  const [loading, setLoading] = useState(false)

  const { onboarding, onChangeInputFields } = props

  const photoDialogActionSheetRef = useRef(null)
  const photoUploadDialogActionSheetRef = useRef(null)

  const dispatch = useDispatch()

  const updatePhotos = photos => {
    setMyphotos(photos)
  }

  useEffect(() => {
    if (currentUser.photos) {
      updatePhotos(currentUser.photos)
    }

    StatusBar.setHidden(false)
  }, [])

  const onSelectAddPhoto = () => {
    photoUploadDialogActionSheetRef.current.show()
  }

  const onPhotoUploadDialogDone = index => {
    if (index == 0) {
      onLaunchCamera()
    }

    if (index == 1) {
      onOpenPhotos()
    }
  }

  const updateUserPhotos = uri => {
    const photos = currentUser?.photos || []
    let pphotos = photos || []

    pphotos.push(uri)

    const data = {
      photos: pphotos,
    }

    updateUserInfo(data)
    updatePhotos(pphotos)
  }

  const onLaunchCamera = () => {
    ImagePicker.openCamera({
      cropping: false,
    }).then(image => {
      startUpload(image, updateUserPhotos)
    })
  }

  const onOpenPhotos = () => {
    ImagePicker.openPicker({
      cropping: false,
    })
      .then(image => {
        startUpload(image, updateUserPhotos)
      })
      .catch(error => {
        console.log(error)
        setTimeout(() => {
          alert(
            localized(
              'An errord occurred while loading image. Please try again.',
            ),
          )
        }, 1000)
      })
  }

  const startUpload = (source, updateUserData) => {
    setLoading(true)

    if (!source) {
      updateUserData(null)
      return
    }

    storageAPI
      .processAndUploadMediaFile(source)
      .then(({ downloadURL }) => {
        if (downloadURL) {
          updateUserData(downloadURL)
        } else {
          // an error occurred
          setLoading(false)
        }
      })
      .catch(error => {
        console.log(error)
        setLoading(false)
      })
  }

  const onSelectDelPhoto = index => {
    selectedItemIndex = index
    photoDialogActionSheetRef.current.show()
  }

  const onPhotoDialogDone = actionSheetActionIndex => {
    const { photos } = currentUser || {}

    if (selectedItemIndex == -1 || selectedItemIndex >= photos.length) {
      return
    }

    if (actionSheetActionIndex == 0) {
      if (photos) {
        photos.splice(selectedItemIndex, 1)
      }

      updateUserInfo({ photos })
      updatePhotos(photos)
    }
  }

  const updateUserInfo = data => {
    if (onboarding) {
      onChangeInputFields(data.photos, 'photos')
      setLoading(false)
      return
    }

    const userRef = firebase.firestore().collection('users').doc(currentUser.id)
    const tempUser = currentUser
    // optimistically update the UI
    dispatch(setUserData({ user: { ...currentUser, ...data } }))
    userRef
      .update(data)
      .then(() => {
        setLoading(false)
      })
      .catch(error => {
        const { message } = error
        setLoading(false)
        dispatch(setUserData({ user: { ...tempUser } }))
        console.log('upload error', error)
      })
  }

  return (
    <View style={[styles.myphotosView, { height: 268 }]}>
      {/* <View style={styles.itemView}>
        <Text style={styles.photoTitleLabel}>{localized('My Photos')}</Text>
      </View> */}

      <View style={styles.slide}>
        <FlatList
          horizontal={false}
          numColumns={3}
          data={[...myphotos, ...Array(6 - myphotos.length).fill(false)]}
          scrollEnabled={false}
          renderItem={({ item, index }) =>
            !item ? (
              <TouchableOpacity
                key={'item' + index}
                style={[styles.myphotosItemView, styles.addPhotoItem]}
                onPress={onSelectAddPhoto}>
                <Image style={styles.icon} source={theme.icons.add} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                key={'item' + index}
                style={styles.myphotosItemView}
                onPress={() => onSelectDelPhoto(index)}>
                <FastImage
                  style={{ width: '100%', height: '100%' }}
                  source={{ uri: item }}
                />
              </TouchableOpacity>
            )
          }
        />
      </View>
      <ActionSheet
        ref={photoDialogActionSheetRef}
        title={localized('Photo Dialog')}
        options={[
          localized('Remove Photo'),
          localized('Cancel'),
          localized('Make Profile Picture'),
        ]}
        cancelButtonIndex={1}
        destructiveButtonIndex={0}
        onPress={onPhotoDialogDone}
      />
      <ActionSheet
        ref={photoUploadDialogActionSheetRef}
        title={localized('Photo Upload')}
        options={[
          localized('Launch Camera'),
          localized('Open Photo Gallery'),
          localized('Cancel'),
        ]}
        cancelButtonIndex={2}
        onPress={onPhotoUploadDialogDone}
      />
      <ActivityModal
        loading={loading}
        title={localized('Please wait')}
        size={'large'}
        activityColor={'white'}
        titleColor={'white'}
        activityWrapperStyle={{
          backgroundColor: '#404040',
        }}
      />
    </View>
  )
}
const dynamicStyles = (theme, appearance) => {
  const width = Dimensions.get('window').width

  return new StyleSheet.create({
    myphotosView: {
      width: '100%',
      paddingHorizontal: 12,
      marginTop: 20,
      marginBottom: 15,
    },
    itemView: {
      width: '100%',
      paddingVertical: 2,
      marginVertical: 2,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'flex-end',
      marginBottom: 11,
    },

    slide: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    slideActivity: {
      height: '100%',
      width: '90%',
    },
    myphotosItemView: {
      width: Math.floor(width * 0.24),
      height: Math.floor(width * 0.24),
      marginHorizontal: 8,
      marginVertical: 8,
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'grey',
      overflow: 'hidden',
    },
    photoTitleLabel: {
      fontWeight: '500',
      fontSize: 17,
      paddingLeft: 22,
      color: theme.colors[appearance].primaryText,
    },
    icon: {
      height: 40,
      width: 40,
      tintColor: theme.colors[appearance].primaryForeground,
    },
    addPhotoItem: {
      borderStyle: 'dashed',
      borderColor: theme.colors[appearance].primaryForeground,
      borderWidth: 2,
      backgroundColor: 'white',
    },
    addPhotoItemIcon: {
      borderRadius: 999,
      bottom: -18,
      right: -18,
      width: 36,
      height: 36,
      position: 'absolute',
      backgroundColor: theme.colors[appearance].primaryForeground,
    },
  })
}

export default PhotoSelector
