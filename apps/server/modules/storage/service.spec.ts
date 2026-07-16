import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import { createSignedUrl, deleteObject, deleteFolder } from "./service";

describe("Storage Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
    if (redis.status !== "ready") {
      await redis.connect();
    }
    await redis.ping();
  });

  afterEach(async () => {
    // No Mongo collections owned by this module (S3 only)
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("createSignedUrl", () => {
    it.todo("should return a signed put URL for the given object key");
    it.todo("should fail when AWS credentials or bucket config are missing");
  });

  describe("deleteObject", () => {
    it.todo("should delete the object for a raw S3 key");
    it.todo("should strip the https URL prefix before deleting");
  });

  describe("deleteFolder", () => {
    it.todo("should delete all objects under the given folder prefix");
    it.todo("should no-op when the folder is empty or does not exist");
  });
});
