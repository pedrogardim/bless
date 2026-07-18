import { describe, it, beforeAll, afterAll, afterEach, expect, vi } from "vitest";
import mongoose from "mongoose";
import { createSignedUrl, deleteObject, deleteFolder } from "./service";
import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const mockSend = vi.hoisted(() => vi.fn());

vi.mock("@aws-sdk/client-s3", () => {
  return {
    S3Client: class {
      send = mockSend;
    },
    PutObjectCommand: class {
      constructor(public input: any) {}
    },
    ListObjectsV2Command: class {
      constructor(public input: any) {}
    },
    DeleteObjectCommand: class {
      constructor(public input: any) {}
    },
    DeleteObjectsCommand: class {
      constructor(public input: any) {}
    },
  };
});

vi.mock("@aws-sdk/s3-request-presigner", () => ({
  getSignedUrl: vi.fn(),
}));

describe("Storage Service", () => {
  afterEach(async () => {
    vi.clearAllMocks();
  });

  describe("createSignedUrl", () => {
    it("should return a signed put URL for the given object key", async () => {
      const testKey = "test.jpg";
      vi.mocked(getSignedUrl).mockResolvedValue("https://fake-s3-url.com/test.jpg");

      const url = await createSignedUrl(testKey);
      expect(url).toBe("https://fake-s3-url.com/test.jpg");

      expect(getSignedUrl).toHaveBeenCalledWith(
        expect.any(S3Client),
        expect.objectContaining({
          input: {
            Bucket: process.env.AWS_S3_BUCKET,
            Key: testKey,
            ACL: "public-read",
          },
        }),
        { expiresIn: 3600 },
      );

      expect(getSignedUrl).toHaveBeenCalledWith(
        expect.any(S3Client),
        expect.any(PutObjectCommand),
        { expiresIn: 3600 },
      );
    });
  });

  describe("deleteObject", () => {
    it("should delete the object for a raw S3 key", async () => {
      const testKey = "test.jpg";

      await deleteObject(testKey);

      expect(mockSend).toHaveBeenCalledWith(expect.any(DeleteObjectCommand));
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          input: {
            Bucket: process.env.AWS_S3_BUCKET,
            Key: testKey,
          },
        }),
      );
    });

    it("should strip the https URL prefix before deleting", async () => {
      const testKey = "https://someurl.com/test.jpg";

      await deleteObject(testKey);
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          input: {
            Bucket: process.env.AWS_S3_BUCKET,
            Key: "test.jpg",
          },
        }),
      );
    });
  });

  describe("deleteFolder", () => {
    it("should delete all objects under the given folder prefix", async () => {
      const testFolder = "test-folder";

      mockSend.mockImplementation((command) => {
        if (command instanceof ListObjectsV2Command) {
          return {
            Contents: [
              { Key: `${command.input.Prefix}photo1.jpg` },
              { Key: `${command.input.Prefix}photo2.jpg` },
            ],
          };
        }

        if (command instanceof DeleteObjectsCommand) {
          return {
            Deleted: command.input?.Delete?.Objects?.map(() => ({})) || [],
          };
        }

        return null;
      });

      const response = await deleteFolder(testFolder);
      expect(response).toEqual([{}, {}]);

      expect(mockSend).toHaveBeenCalledWith(expect.any(ListObjectsV2Command));
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          input: {
            Bucket: process.env.AWS_S3_BUCKET,
            Prefix: `${testFolder}/`,
          },
        }),
      );

      expect(mockSend).toHaveBeenCalledWith(expect.any(DeleteObjectsCommand));
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          input: {
            Bucket: process.env.AWS_S3_BUCKET,
            Delete: {
              Objects: [{ Key: `${testFolder}/photo1.jpg` }, { Key: `${testFolder}/photo2.jpg` }],
            },
          },
        }),
      );
    });

    it("should no-op when the folder is empty or does not exist", async () => {
      const testFolder = "test-folder";

      mockSend.mockImplementation((command) => {
        if (command instanceof ListObjectsV2Command) {
          return { Contents: [] };
        }
        return null;
      });

      const response = await deleteFolder(testFolder);
      expect(response).toEqual([]);

      expect(mockSend).not.toHaveBeenCalledWith(expect.any(DeleteObjectsCommand));
    });
  });
});
