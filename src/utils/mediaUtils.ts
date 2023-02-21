import axios from 'axios';
import config from '../config';
import moment from 'moment';
import { Alert } from 'react-native';
import {
  requestCameraPermissionsAsync,
  launchCameraAsync,
  launchImageLibraryAsync,
  ImagePickerAsset,
} from 'expo-image-picker';
import Constants from 'expo-constants';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

const compressImage = async (image: ImagePickerAsset) => {
  const newHeight = image.height > 1920 ? 1920 : image.height;
  const compressedImage = await manipulateAsync(
    image.uri,
    [{ resize: { height: newHeight } }],
    {
      format: SaveFormat.JPEG,
      compress: 0.4,
    },
  );
  return compressedImage;
};

export async function pickOrTakePictureAsync(
  onImageUploaded: (url: string) => void,
  setIsUploading: (isUploading: boolean) => void,
  isCamera: boolean,
  route?: string,
) {
  if (isCamera) {
    const permission = await requestCameraPermissionsAsync();
    if (!permission.granted) {
      return;
    }
  }

  setIsUploading(true);

  const result = await (isCamera
    ? launchCameraAsync()
    : launchImageLibraryAsync());

  if (!result.canceled) {
    const pickedImage = result.assets[0];
    const compressedImage = await compressImage(pickedImage);

    const image = {
      uri: compressedImage.uri,
      type: 'image/jpeg',
      name: `${messageIdGenerator()}.jpg`,
    };
    const imgForm = new FormData();
    imgForm.append('route', route);
    imgForm.append('image', image);

    try {
      const urlResponse = await axios.post(
        `${config.apiUrl}/storage/upload`,
        imgForm,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      setIsUploading(false);
      onImageUploaded(urlResponse.data);
    } catch (err) {
      setIsUploading(false);
      Alert.alert('Erro ao carregar foto');
    }
  } else {
    setIsUploading(false);
  }
}

export const removeFileFromStorage = async (fileUrl: string) => {
  const response = await axios.post(`${config.apiUrl}/storage/remove`, {
    fileUrl,
  });
  return response.status === 200;
};

const messageIdGenerator = () =>
  Constants.installationId + '_' + Constants.sessionId + '_' + moment().unix();
