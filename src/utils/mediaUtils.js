import { Permissions, Location, Linking } from 'expo';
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

/* 
export default async function getPermissionAsync(permission) {
  const { status } = await Permissions.askAsync(permission);
  if (status !== 'granted') {
    const { name } = Constants.manifest;
    const permissionName = permission.toLowerCase().replace('_', ' ');
    Alert.alert(
      'Cannot be done 😞',
      `If you would like to use this feature, you'll need to enable the ${permissionName} permission in your phone settings.`,
      [
        {
          text: "Let's go!",
          onPress: () => Linking.openURL('app-settings:'),
        },
        { text: 'Nevermind', onPress: () => {}, style: 'cancel' },
      ],
      { cancelable: true },
    );

    return false;
  }
  return true;
}

export async function getLocationAsync(onSend) {
  if (await getPermissionAsync(Permissions.LOCATION)) {
    const location = await Location.getCurrentPositionAsync({});
    if (location) {
      onSend([{ location: location.coords }]);
    }
  }
}
 */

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
  onUploading,
  isCamera,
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
    onUploading(true);
    RNS3.put(file, options)
      .progress(event => {
        console.log(`percent: ${event.percent}`);
      })
      .then(response => {
        onUploading(false);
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
