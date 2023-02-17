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

const uploadGCSProcess = (fileData, route) =>
  new Promise(async (resolve, reject) => {
    const filename = route + fileData.filename;
    const blob = bucket.file(filename);
    const buffer = await fileData.toBuffer();

    const blobStream = blob.createWriteStream();

    blobStream.on('finish', () => {
      resolve(getPublicUrl(filename));
    });

    blobStream.on('error', err => {
      reject(err);
      throw boom.boomify(err);
    });

    blobStream.end(buffer);
  });

export const upload = async (req, res) => {
  const image = req.body.image;
  const route = req.body.route.value;
  return await uploadGCSProcess(image, route);
};

export const remove = async (req, res) => {
  const { fileUrl } = req.body;
  const fileName = fileUrl.replace(
    `https://storage.googleapis.com/${bucketName}/`,
    '',
  );
  return await bucket.file(fileName).delete();
};

export const removeFolder = async folder => {
  try {
    const [files] = await bucket.getFiles({ prefix: `${folder}` });
    return await Promise.allSettled(
      files.map(file => file.delete({ ignoreNotFound: true })),
    );
  } catch (err) {
    throw boom.boomify(err);
  }
};
