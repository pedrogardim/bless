import React, { useRef, useState } from 'react';
import { TouchableHighlight, View, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'react-native-paper';

import { Circle } from 'react-native-progress';
// @ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// @ts-ignore
import ActionSheet from 'react-native-actionsheet';

import {
  pickOrTakePictureAsync,
  removeFileFromStorage,
} from '../../../utils/mediaUtils';

import styles from './styles';

interface PhotoSelectorProps {
  images: string[];
  onChange: (images: string[]) => void;
}

//useState approach caused setItemAsMain function using an old state
let lastSelectedItemIndex: null | number = null;

const PhotoSelector = ({ images, onChange }: PhotoSelectorProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const photoDialogActionSheetRef = useRef(null);
  const photoUploadDialogActionSheetRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const onImageUploaded = (url: string) => {
    console.log('url', url);
    onChange([...images, url]);
  };

  const setItemAsMain = () => {
    const newImageArray = [...images];
    const element = newImageArray.splice(lastSelectedItemIndex as number, 1)[0];
    newImageArray.splice(0, 0, element);
    onChange(newImageArray);
  };

  const removeImage = async () => {
    const success = await removeFileFromStorage(
      images[lastSelectedItemIndex as number],
    );
    if (success) {
      onChange(images.filter((_, i) => i !== lastSelectedItemIndex));
    }
  };

  const onItemPress = (index: number) => {
    const options = photoDialogActionSheetRef.current as any;
    const uploadOptions = photoUploadDialogActionSheetRef.current as any;

    lastSelectedItemIndex = index;
    index < images.length ? options.show() : uploadOptions.show();
  };

  const onPhotoDialogDone = (index: number) => {
    switch (index) {
      case 0:
        setItemAsMain();
        return;
      case 1:
        removeImage();
        return;

      default:
    }
  };

  const onPhotoUploadDialogDone = (index: number) =>
    pickOrTakePictureAsync(
      onImageUploaded,
      setIsUploading,
      index === 0 ? true : false,
    );

  return (
    <>
      <View style={styles.container}>
        {isUploading && (
          <View style={styles.progressContainer}>
            <Circle
              indeterminate
              size={64}
              color={colors.primary}
              borderWidth={8}
            />
          </View>
        )}
        {[...images, ...Array(6 - images.length).fill(0)].map((item, index) => (
          <TouchableHighlight
            key={index}
            style={[styles.item, isUploading && styles.inactive]}
            onPress={() => onItemPress(index)}
          >
            {item ? (
              <Image style={styles.itemImage} source={{ uri: item }} />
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
