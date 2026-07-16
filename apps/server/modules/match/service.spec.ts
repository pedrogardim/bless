import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import Match from "./model";
import { saveMatch, resetUserMatches, deleteMatch, getByUserId } from "./service";

describe("Match Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
    if (redis.status !== "ready") {
      await redis.connect();
    }
    await redis.ping();
  });

  afterEach(async () => {
    await Match.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("saveMatch", () => {
    it.todo("should create a match between two users and increase their energy");
    it.todo("should mark the match as instant when isInstant is true");
  });

  describe("resetUserMatches", () => {
    it.todo("should delete all matches belonging to the user");
    it.todo("should return an empty list when the user has no matches");
  });

  describe("deleteMatch", () => {
    it.todo("should remove the match, its messages, and related chat files");
    it.todo("should switch the relation type to dislike when source and target are provided");
  });

  describe("getByUserId", () => {
    it.todo("should return the user's matches with counterpart profile data sorted by last message");
    it.todo("should return an empty list when the user has no matches");
  });
});
