import React, { useRef, useState } from 'react';
import { TouchableHighlight, View, Image } from 'react-native';
import { useTranslation } from 'react-i18next';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ActionSheet from 'react-native-actionsheet';

import { pickOrTakePictureAsync } from '../../../utils/mediaUtils';

import styles from './styles';

const PhotoSelector = ({ images, onChange }) => {
  const { t } = useTranslation();

  const photoDialogActionSheetRef = useRef(null);
  const photoUploadDialogActionSheetRef = useRef(null);

  const onImageUploaded = url => {
    console.log('url', url);
    onChange([...images, url]);
  };

  const onItemPress = item => {
    item
      ? photoDialogActionSheetRef.current.show()
      : photoUploadDialogActionSheetRef.current.show();
  };

  const onPhotoDialogDone = index => {};

  const onPhotoUploadDialogDone = index => {
    const onUploading = isUploading => {
      console.log(isUploading ? 'Uploading...' : 'Done');
    };
    switch (index) {
      case 0:
        pickOrTakePictureAsync(onImageUploaded, onUploading, true);
        return;
      case 1:
        pickOrTakePictureAsync(onImageUploaded, onUploading);
        return;

      default:
    }
  };

  return (
    <>
      <View style={styles.container}>
        {[...images, ...Array(6 - images.length).fill(0)].map((item, index) => (
          <TouchableHighlight
            key={index}
            style={styles.item}
            onPress={() => onItemPress(item)}>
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
          t('profile.photoSelector.removePhoto'),
          t('ui.cancel'),
          t('profile.photoSelector.makeMain'),
        ]}
        cancelButtonIndex={1}
        destructiveButtonIndex={0}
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
