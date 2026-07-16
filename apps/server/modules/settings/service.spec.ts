import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import Settings from "./model";
import { getSettings, updateSettings } from "./service";

describe("Settings Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
    if (redis.status !== "ready") {
      await redis.connect();
    }
    await redis.ping();
  });

  afterEach(async () => {
    await Settings.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("getSettings", () => {
    it.todo("should return the current settings document");
    it.todo("should return null when no settings document exists");
  });

  describe("updateSettings", () => {
    it.todo("should update the existing settings document");
    it.todo("should return null when no settings document exists to update");
  });
});
