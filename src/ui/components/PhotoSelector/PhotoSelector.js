import React, { useRef, useState } from 'react';
import { TouchableHighlight, View, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import ProgressCircle from 'react-native-progress/Circle';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ActionSheet from 'react-native-actionsheet';

import { pickOrTakePictureAsync } from '../../../utils/mediaUtils';

import styles from './styles';

//useState approach caused setItemAsMain function using an old state
let lastSelectedItemIndex = null;

const PhotoSelector = ({ images, onChange }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const photoDialogActionSheetRef = useRef(null);
  const photoUploadDialogActionSheetRef = useRef(null);
  const [uploadingStatus, setUploadingStatus] = useState(null);

  const isUploading = uploadingStatus !== null;

  const onImageUploaded = url => {
    console.log('url', url);
    onChange([...images, url]);
  };

  const setItemAsMain = () => {
    const newImageArray = [...images];
    const element = newImageArray.splice(lastSelectedItemIndex, 1)[0];
    newImageArray.splice(0, 0, element);
    onChange(newImageArray);
  };

  const onItemPress = index => {
    lastSelectedItemIndex = index;
    index < images.length
      ? photoDialogActionSheetRef.current.show()
      : photoUploadDialogActionSheetRef.current.show();
  };

  const onPhotoDialogDone = index => {
    switch (index) {
      case 0:
        setItemAsMain();
        return;
      case 1:
        //TODO: image delete FROM S3 function
        return;

      default:
    }
  };

  const onPhotoUploadDialogDone = index =>
    pickOrTakePictureAsync(
      onImageUploaded,
      index === 0 ? true : false,
      setUploadingStatus,
    );

  return (
    <>
      <View style={styles.container}>
        {isUploading && (
          <View style={styles.progressContainer}>
            <ProgressCircle
              size={64}
              color={colors.primary}
              progress={uploadingStatus}
              style={styles.progress}
              thickness={8}
              borderWidth={0}
            />
          </View>
        )}
        {[...images, ...Array(6 - images.length).fill(0)].map((item, index) => (
          <TouchableHighlight
            key={index}
            style={[styles.item, isUploading && styles.inactive]}
            onPress={() => onItemPress(index)}>
            {item ? (
              <Image
                style={{ width: '100%', height: '100%' }}
                source={{ uri: item }}
              />
            ) : (
              <Icon name="image-plus" color="white" size={32} />
            )}
          </TouchableHighlight>
        ))}
      </View>
      <ActionSheet
        ref={photoDialogActionSheetRef}
        title={t('profile.photoSelector.modifyPhoto')}
        options={[
          t('profile.photoSelector.makeMain'),
          t('profile.photoSelector.removePhoto'),
          t('ui.cancel'),
        ]}
        cancelButtonIndex={2}
        destructiveButtonIndex={1}
        onPress={onPhotoDialogDone}
      />
      <ActionSheet
        ref={photoUploadDialogActionSheetRef}
        title={t('profile.photoSelector.photoUpload')}
        options={[
          t('profile.photoSelector.launchCamera'),
          t('profile.photoSelector.fromGallery'),
          t('ui.cancel'),
        ]}
        cancelButtonIndex={2}
        onPress={onPhotoUploadDialogDone}
      />
    </>
  );
};

export default PhotoSelector;
