import moment from 'moment';
import { Alert } from 'react-native';
import {
  requestCameraPermissionsAsync,
  launchCameraAsync,
  launchImageLibraryAsync,
  ImagePickerAsset
} from 'expo-image-picker';
import Constants from 'expo-constants';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

import { authRequest } from './http';

const processImage = async (image: ImagePickerAsset, size?: number) => {
  const aspectRatio = image.width / image.height;
  const greaterDim = aspectRatio >= 1 ? 'width' : 'height';
  const smallerDim = aspectRatio < 1 ? 'width' : 'height';

  const resizeRule = size
    ? { [smallerDim]: size }
    : { [greaterDim]: image[greaterDim] > 1920 ? 1920 : image[greaterDim] };

  const newImage = await manipulateAsync(image.uri, [{ resize: resizeRule }], {
    format: SaveFormat.JPEG,
    compress: 0.5
  });
  return newImage;
};

export async function pickOrTakePictureAsync(
  onImageUploaded: (url: string) => void,
  setIsUploading: (isUploading: boolean) => void,
  isCamera: boolean,
  route: string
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

  // console.log('>>>>>>> result', result);

  if (result.assets && result.assets[0]) {
    const pickedImage = result.assets[0];
    // console.log('>>>>>>> pickedImage', pickedImage);

    const fileId = messageIdGenerator();

    const fullImageFile = await processImage(pickedImage);

    const fullImage = {
      uri: fullImageFile.uri,
      type: 'image/jpeg',
      name: `${fileId}.jpg`
    };

    const imgForm = new FormData();

    imgForm.append('route', route);
    imgForm.append('file', fullImage);

    //include smaller resized images if is a profile pic
    if (route.includes('users')) {
      //route === "users/:id"
      const mdImageFile = await processImage(pickedImage, 400);
      const smImageFile = await processImage(pickedImage, 128);

      const mdImage = {
        uri: mdImageFile.uri,
        type: 'image/jpeg',
        name: `${fileId}-md.jpg`
      };

      const smImage = {
        uri: smImageFile.uri,
        type: 'image/jpeg',
        name: `${fileId}-sm.jpg`
      };

      imgForm.append('mdImage', mdImage);
      imgForm.append('smImage', smImage);
    }

    try {
      const urlResponse = await authRequest('storage/upload', imgForm, 'POST', {
        Accept: 'application/json',
        'Content-Type': 'multipart/form-data'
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
  route?: string
) {
  setIsUploading(true);
  const audio = {
    uri,
    name: `${messageIdGenerator()}.m4a`,
    type: 'audio/mp4'
  };
  const audioForm = new FormData();
  audioForm.append('route', route);
  audioForm.append('file', audio);

  try {
    const urlResponse = await authRequest('storage/upload', audioForm, 'POST', {
      Accept: 'application/json',
      'Content-Type': 'multipart/form-data'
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
