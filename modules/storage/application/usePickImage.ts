import {
  requestCameraPermissionsAsync,
  launchCameraAsync,
  launchImageLibraryAsync,
} from "expo-image-picker";
import { imageNameGenerator, processImage } from "../utils/imageUtils";
import { useUploadFile } from "./useUploadFile";

type PickImageInput = {
  method: "camera" | "gallery";
  folder: string;
};

export const usePickImage = () => {
  const { uploadFile, isPending, deleteObject } = useUploadFile();

  const pickAndUploadImage = async ({ method, folder }: PickImageInput) => {
    if (method === "camera") {
      const permission = await requestCameraPermissionsAsync();
      if (!permission.granted) return;
    }

    const result = await (method === "camera" ? launchCameraAsync() : launchImageLibraryAsync());

    // console.log('>>>>>>> result', result);

    if (!result.assets || !result.assets[0]) return;

    const pickedImage = result.assets[0];
    // console.log('>>>>>>> pickedImage', pickedImage);

    const fileName = imageNameGenerator();

    const file = await processImage(pickedImage);

    return await uploadFile(file.uri, `${folder}/${fileName}.jpg`, "user-images");

    // Alert.alert('Erro ao carregar foto');
  };

  return {
    pickAndUploadImage,
    deleteObject,
    isPending,
  };
};
