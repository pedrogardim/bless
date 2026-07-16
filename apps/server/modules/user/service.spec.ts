import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import User, { DeletedUser } from "./model";
import {
  getUsers,
  getUserById,
  getUserProfile,
  addUser,
  getUserBy,
  updateUser,
  updateUserEnergy,
  deleteUser,
  updateUserActivity,
  checkUserPlan,
  getRefererLink,
  isUserGold,
} from "./service";

describe("User Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
    if (redis.status !== "ready") {
      await redis.connect();
    }
    await redis.ping();
  });

  afterEach(async () => {
    await User.deleteMany({});
    await DeletedUser.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("getUsers", () => {
    it.todo("should return paginated users matching search and filters");
    it.todo("should return an empty result set when no users match");
  });

  describe("getUserById", () => {
    it.todo("should return the user for a valid id");
    it.todo("should return null when the user does not exist");
  });

  describe("getUserProfile", () => {
    it.todo("should return the profile enriched with affinity, distance, and matchesCount");
    it.todo("should handle missing user or target user gracefully");
  });

  describe("addUser", () => {
    it.todo("should create a new user with createdAt set");
    it.todo("should fail when required user fields are invalid");
  });

  describe("getUserBy", () => {
    it.todo("should return the user matching the given key and value");
    it.todo("should return null when no user matches");
  });

  describe("updateUser", () => {
    it.todo("should update user fields and refresh lastActivityAt");
    it.todo("should upsert a user when upsert is true and the id does not exist");
  });

  describe("updateUserEnergy", () => {
    it.todo("should update the user's energyLevel and lastActivityAt");
    it.todo("should upsert energy when upsert is true and the user does not exist");
  });

  describe("deleteUser", () => {
    it.todo("should remove the user and related matches, relations, and images, and archive to DeletedUser");
    it.todo("should handle deleting a user with no matches or relations");
  });

  describe("updateUserActivity", () => {
    it.todo("should update lastActivityAt for an existing user");
    it.todo("should no-op when the user id does not exist");
  });

  describe("checkUserPlan", () => {
    it.todo("should return the user's plan");
    it.todo("should return undefined when the user does not exist");
  });

  describe("getRefererLink", () => {
    it.todo("should return a referral deep link containing the user id");
  });

  describe("isUserGold", () => {
    it.todo("should return true for paid gold or temporary goldUntil users");
    it.todo("should return false for non-gold users or missing users");
  });
});
