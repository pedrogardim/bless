import { trpc } from 'modules/common/trpc';
import { putSignedUrlFile } from '../interface/s3Api';
import { useMutation } from '@tanstack/react-query';

export const useUploadFile = () => {
  const { storage } = trpc.useUtils();

  const { mutateAsync: upload, isPending: isPutPending } = useMutation({
    mutationFn: putSignedUrlFile
  });

  const uploadFile = async (uri: string, key: string) => {
    const signedUrl = await storage.createSignedUrl.fetch(key);
    return await upload({ signedUrl, fileUri: uri });
  };

  const { mutateAsync: deleteObject, isPending: isDeletePending } =
    trpc.storage.deleteObject.useMutation();

  return {
    uploadFile,
    deleteObject,
    isPending: isDeletePending || isPutPending
  };
};
