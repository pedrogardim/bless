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
  const file = req.body.file;
  const mdImage = req.body.mdImage;
  const smImage = req.body.smImage;

  const route = req.body.route.value;

  //multisize upload?
  if (smImage && mdImage) {
    const urls = await Promise.all([
      uploadGCSProcess(file, route),
      uploadGCSProcess(mdImage, route),
      uploadGCSProcess(smImage, route),
    ]);
    return urls[0];
  } else {
    return await uploadGCSProcess(file, route);
  }
};

export const remove = async (req, res) => {
  const { fileUrl } = req.body;
  const fileName = fileUrl.replace(
    `https://storage.googleapis.com/${bucketName}/`,
    '',
  );

  if (await fileExists(sizeToFilename(fileName, 'md'))) {
    await bucket.file(sizeToFilename(fileName, 'md')).delete();
    await bucket.file(sizeToFilename(fileName, 'sm')).delete();
  }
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

const fileExists = async fileName => {
  const file = bucket.file(fileName);
  try {
    await file.getMetadata();
    return true;
  } catch (error) {
    return false;
  }
};

const sizeToFilename = (fileName, size) =>
  fileName.replace('.jpg', '') + `-${size}.jpg`;
