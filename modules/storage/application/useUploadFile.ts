import { useStorage } from "../../../src/hooks/useStorage";

export const useUploadFile = () => {
  const { uploadImage, deleteFile, isUploading } = useStorage();

  const uploadFile = async (uri: string, key: string, bucket: string = "user-images") => {
    return await uploadImage(uri, bucket, key);
  };

  const deleteObject = async (bucket: string, path: string) => {
    return await deleteFile(bucket, path);
  };

  return {
    uploadFile,
    deleteObject,
    isPending: isUploading,
  };
};
