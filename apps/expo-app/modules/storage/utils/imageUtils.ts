import Constants from 'expo-constants';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { ImagePickerAsset } from 'expo-image-picker';

export const imageNameGenerator = () =>
  Constants.installationId + '_' + Constants.sessionId + '_' + Date.now();

export const processImage = async (image: ImagePickerAsset, size?: number) => {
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
