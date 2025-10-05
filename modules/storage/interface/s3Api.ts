export const putSignedUrlFile = async ({
  signedUrl,
  fileUri
}: {
  signedUrl: string;
  fileUri: string;
}): Promise<string | undefined> => {
  const file = await fetch(fileUri);
  const blob = await file.blob();
  await fetch(signedUrl, {
    method: 'PUT',
    body: blob,
    headers: {
      'Content-Type': blob.type
    }
  });
  return signedUrl.split('?')[0];
};
