import { PhotoSelector as UIPhotoSelector } from 'uikit';
import { LoadingIndicator } from 'components/LoadingIndicator';

import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { useActionSheet } from '@expo/react-native-action-sheet';

import { usePickImage } from 'modules/storage/application/usePickImage';
import { Alert } from 'react-native';
import { useCurrentUser } from 'modules/user/useCurrentUser';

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
    const { pickAndUploadImage, isPending, deleteObject } = usePickImage();
    const appUser = useCurrentUser();

    const setItemAsMain = () => {
        const newImageArray = [...images];
        const element = newImageArray.splice(lastSelectedItemIndex as number, 1)[0];
        newImageArray.splice(0, 0, element);
        onChange(newImageArray);
    };

    const removeImage = async (index: number) => {
        const success = await deleteObject(images[index as number]);
        if (success) onChange(images.filter((_, i) => i !== index));
    };

    const onGalleryItemPress = (index: number) => {
        lastSelectedItemIndex = index;
        index < images.length ? openPhotoOptions() : openPhotoUploadOptions();
    };

    const onPhotoUpload = async (method: 'camera' | 'gallery') => {
        const url = await pickAndUploadImage({
            method,
            folder: `users/${appUser._id as string}`
        });
        if (!url) return Alert.alert('Error');
        onChange([...images, url as string]);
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
                onPhotoUpload(selectedIndex === 0 ? 'camera' : 'gallery');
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
                        removeImage(lastSelectedItemIndex as number);
                        return;

                    default:
                        return;
                }
            }
        );
    };

    return (
        <>
            {isPending && <LoadingIndicator />}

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
