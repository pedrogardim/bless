import React, { useState } from 'react';
import { TouchableHighlight, View, Image } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

// @ts-ignore
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useActionSheet } from '@expo/react-native-action-sheet';

import {
  pickOrTakePictureAsync,
  removeFileFromStorage,
} from '../../../utils/mediaUtils';

import styles from './styles';
import Spinner from '../Spinner/Spinner';

interface PhotoSelectorProps {
  images: string[];
  onChange: (images: string[]) => void;
  error?: string;
}

//useState approach caused setItemAsMain function using an old state
let lastSelectedItemIndex: null | number = null;

const PhotoSelector = ({ images, onChange, error }: PhotoSelectorProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { showActionSheetWithOptions } = useActionSheet();
  const [isUploading, setIsUploading] = useState(false);
  const { appUser } = useSelector((state: any) => state.appUser);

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

  const onGalleryItemPress = (index: number) => {
    lastSelectedItemIndex = index;
    index < images.length ? openPhotoOptions() : openPhotoUploadOptions();
  };

  const openPhotoUploadOptions = () => {
    const options = [
      t('profile.photoSelector.launchCamera'),
      t('profile.photoSelector.fromGallery'),
      t('ui.cancel'),
    ];

    showActionSheetWithOptions(
      { options, cancelButtonIndex: 2 },
      selectedIndex => {
        if (selectedIndex === 2) {
          return;
        }
        pickOrTakePictureAsync(
          onImageUploaded,
          setIsUploading,
          selectedIndex === 0 ? true : false,
          `users/${appUser._id}/`,
        );
      },
    );
  };
  const openPhotoOptions = () => {
    const options = [
      t('profile.photoSelector.makeMain'),
      t('profile.photoSelector.removePhoto'),
      t('ui.cancel'),
    ];

    showActionSheetWithOptions(
      { options, destructiveButtonIndex: 1, cancelButtonIndex: 2 },
      selectedIndex => {
        switch (selectedIndex) {
          case 0:
            setItemAsMain();
            return;
          case 1:
            removeImage();
            return;

          default:
            return;
        }
      },
    );
  };

  return (
    <>
      <View style={styles.container}>
        {isUploading && <Spinner />}
        {[...images, ...Array(6 - images.length).fill(0)].map((item, index) => (
          <TouchableHighlight
            key={index}
            style={[styles.item, isUploading && styles.inactive]}
            onPress={() => onGalleryItemPress(index)}
          >
            {item ? (
              <Image style={styles.itemImage} source={{ uri: item }} />
            ) : (
              <Icon name="image-plus" color="white" size={32} />
            )}
          </TouchableHighlight>
        ))}
      </View>
      {error && (
        <Text style={{ ...styles.errorMessage, color: colors.primary }}>
          {error}
        </Text>
      )}
    </>
  );
};

export default PhotoSelector;
