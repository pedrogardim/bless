import React, { useState } from 'react';
import { PhotoSelector as UIPhotoSelector } from 'uikit';
import { LoadingIndicator } from 'components/LoadingIndicator';

import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { useActionSheet } from '@expo/react-native-action-sheet';

import {
  pickOrTakePictureAsync,
  removeFileFromStorage
} from 'utils/mediaUtils';

interface PhotoSelectorProps {
  images: string[];
  onChange: (images: string[]) => void;
  error?: string;
}

//useState approach caused setItemAsMain function using an old state
let lastSelectedItemIndex: null | number = null;

const PhotoSelector = ({ images, onChange, error }: PhotoSelectorProps) => {
  const { t } = useTranslation();
  const { showActionSheetWithOptions } = useActionSheet();
  const [isLoading, setIsLoading] = useState(false);
  const { appUser } = useSelector((state: any) => state.appUser);

  const onImageUploaded = (url: string) => {
    // console.log('url', url);
    onChange([...images, url]);
  };

  const setItemAsMain = () => {
    const newImageArray = [...images];
    const element = newImageArray.splice(lastSelectedItemIndex as number, 1)[0];
    newImageArray.splice(0, 0, element);
    onChange(newImageArray);
  };

  const removeImage = async index => {
    setIsLoading(true);
    const success = await removeFileFromStorage(images[index as number]);
    if (success) {
      onChange(images.filter((_, i) => i !== index));
    }
    setIsLoading(false);
  };

  const onGalleryItemPress = (index: number) => {
    lastSelectedItemIndex = index;
    index < images.length ? openPhotoOptions() : openPhotoUploadOptions();
  };

  const openPhotoUploadOptions = () => {
    const options = [
      t('profile.photoSelector.launchCamera'),
      t('profile.photoSelector.fromGallery'),
      t('ui.cancel')
    ];

    showActionSheetWithOptions(
      { options, cancelButtonIndex: 2 },
      selectedIndex => {
        if (selectedIndex === 2) {
          return;
        }
        pickOrTakePictureAsync(
          onImageUploaded,
          setIsLoading,
          selectedIndex === 0 ? true : false,
          `users/${appUser._id}/`
        );
      }
    );
  };

  const openPhotoOptions = () => {
    const options = [
      t('profile.photoSelector.makeMain'),
      t('profile.photoSelector.removePhoto'),
      t('ui.cancel')
    ];

    showActionSheetWithOptions(
      { options, destructiveButtonIndex: 1, cancelButtonIndex: 2 },
      selectedIndex => {
        switch (selectedIndex) {
          case 0:
            setItemAsMain();
            return;
          case 1:
            removeImage(lastSelectedItemIndex);
            return;

          default:
            return;
        }
      }
    );
  };

  return (
    <>
      {isLoading && <LoadingIndicator />}

      <UIPhotoSelector
        images={images}
        onItemSelect={index => onGalleryItemPress(index)}
        onItemAdd={index => onGalleryItemPress(index)}
        onItemDelete={index => onGalleryItemPress(index)}
        error={!!error}
        helperText={error}
      />
    </>
  );
};

export default PhotoSelector;
