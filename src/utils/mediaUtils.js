import { Alert } from 'react-native';
import { RNS3 } from 'react-native-aws3';
import AwsConfig from '../config/AwsConfig';
import moment from 'moment';

import {
  requestCameraPermissionsAsync,
  launchCameraAsync,
  launchImageLibraryAsync,
} from 'expo-image-picker';
import Constants from 'expo-constants';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

const compressImage = async image => {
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
  onImageUploaded,
  isCamera,
  onUploadChanged,
) {
  if (isCamera) {
    const permission = await requestCameraPermissionsAsync();
    if (!permission.granted) {
      return;
    }
  }
  const result = await (isCamera
    ? launchCameraAsync()
    : launchImageLibraryAsync());

  if (!result.canceled) {
    const pickedImage = result.assets[0];
    const compressedImage = await compressImage(pickedImage);

    //AWS S3
    const { uri } = compressedImage;
    const options = AwsConfig;
    const file = {
      uri,
      name: `${messageIdGenerator()}.jpg`,
      type: 'image/jpeg',
    };
    onUploadChanged(0);
    RNS3.put(file, options)
      .progress(event => {
        onUploadChanged(event.percent);
      })
      .then(response => {
        onUploadChanged(null);
        console.log(response, 'response from rns3');
        if (response.status !== 201) {
          console.log('Something went wrong, and the pic was not uploaded.');
          return;
        }
        onImageUploaded(response.headers.location);
        return response.headers.location;
      });
  }
}

export function messageIdGenerator() {
  return (
    Constants.installationId + '_' + Constants.sessionId + '_' + moment().unix()
  );
}
