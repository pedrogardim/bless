import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
  DeleteObjectsCommand,
} from "@aws-sdk/client-s3";
import * as dotenv from "dotenv";
dotenv.config();

const { AWS_ACCESS_KEY, AWS_SECRET_KEY, AWS_S3_BUCKET } = process.env as Record<string, string>;

const client = new S3Client({
  region: "us-east-1",
  credentials: {
    accessKeyId: AWS_ACCESS_KEY,
    secretAccessKey: AWS_SECRET_KEY,
  },
});

export const createSignedUrl = async (key: string): Promise<string> => {
  const command = new PutObjectCommand({
    Bucket: AWS_S3_BUCKET,
    Key: key,
    ACL: "public-read",
  });
  return await getSignedUrl(client, command, { expiresIn: 3600 });
};

export const deleteObject = async (key: string) => {
  if (key.startsWith("https://")) key = key.split(".com/")[1];

  const command = new DeleteObjectCommand({
    Bucket: AWS_S3_BUCKET,
    Key: key,
  });
  return await client.send(command);
};

export const deleteFolder = async (folderKey: string) => {
  if (!folderKey.endsWith("/")) {
    folderKey += "/";
  }

  const listCommand = new ListObjectsV2Command({
    Bucket: AWS_S3_BUCKET,
    Prefix: folderKey,
  });

  const listResponse = await client.send(listCommand);

  if (!listResponse.Contents || listResponse.Contents.length === 0) {
    console.log("Folder is empty or does not exist.");
    return [];
  }

  const deleteParams = {
    Bucket: AWS_S3_BUCKET,
    Delete: {
      Objects: listResponse.Contents.map((item) => ({ Key: item.Key })),
    },
  };

  const deleteCommand = new DeleteObjectsCommand(deleteParams);
  const deleteResponse = await client.send(deleteCommand);
  return deleteResponse.Deleted;
};
