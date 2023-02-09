import { Storage } from '@google-cloud/storage';
import boom from 'boom';

const gcs = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
  keyFilename: 'src/config/gcs-credentials.json',
});

const bucketName = process.env.GCP_BUCKET_NAME;
const bucket = gcs.bucket(bucketName);

const getPublicUrl = filename =>
  `https://storage.googleapis.com/${bucketName}/${filename}`;

const uploadGCSProcess = fileData =>
  new Promise(async (resolve, reject) => {
    const blob = bucket.file(fileData.filename);
    const buffer = await fileData.toBuffer();

    const blobStream = blob.createWriteStream();

    blobStream.on('finish', () => {
      resolve(getPublicUrl(fileData.filename));
    });

    blobStream.on('error', err => {
      reject(err);
      throw boom.boomify(err);
    });

    blobStream.end(buffer);
  });

export const upload = async (req, res) => {
  const fileData = await req.file();
  return await uploadGCSProcess(fileData);
};

export const remove = async (req, res) => {
  const { fileUrl } = req.body;
  const fileName = fileUrl.replace(
    `https://storage.googleapis.com/${bucketName}/`,
    '',
  );
  return await bucket.file(fileName).delete();
};
