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

import { authRequest } from './http';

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
  console.log('>>>>>>> pickOrTakePictureAsync', 1);

  if (isCamera) {
    const permission = await requestCameraPermissionsAsync();
    if (!permission.granted) {
      return;
    }
  }

  console.log('>>>>>>> pickOrTakePictureAsync', 2);

  setIsUploading(true);
  console.log('>>>>>>> pickOrTakePictureAsync', 3);

  const result = await (isCamera
    ? launchCameraAsync()
    : launchImageLibraryAsync());

  console.log('>>>>>>> pickOrTakePictureAsync', 4);

  console.log('>>>>>>> result', result);

  if (!result.canceled) {
    const pickedImage = result.assets[0];
    console.log('>>>>>>> pickedImage', pickedImage);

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
      const urlResponse = await authRequest('storage/upload', imgForm, 'POST', {
        Accept: 'application/json',
        'Content-Type': 'multipart/form-data',
      });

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

export async function uploadAudio(
  uri: string,
  onAudioUploaded: (url: string) => void,
  setIsUploading: (isUploading: boolean) => void,
  route?: string,
) {
  setIsUploading(true);
  const audio = {
    uri,
    name: `${messageIdGenerator()}.m4a`,
    type: 'audio/mp4',
  };
  const audioForm = new FormData();
  audioForm.append('route', route);
  audioForm.append('image', audio);

  try {
    const urlResponse = await authRequest('storage/upload', audioForm, 'POST', {
      Accept: 'application/json',
      'Content-Type': 'multipart/form-data',
    });

    setIsUploading(false);
    onAudioUploaded(urlResponse.data);
  } catch (err) {
    setIsUploading(false);
    Alert.alert('Erro ao carregar o audio');
    console.log(err.message);
  }
}

export const removeFileFromStorage = async (fileUrl: string) => {
  const response = await authRequest('storage/remove', { fileUrl }, 'POST');
  return response.status === 200;
};

const messageIdGenerator = () =>
  Constants.installationId + '_' + Constants.sessionId + '_' + moment().unix();
