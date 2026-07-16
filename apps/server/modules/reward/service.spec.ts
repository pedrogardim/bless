import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import User from "../user/model";
import { getUserReferrals, checkAndRewardAffiliate, incrementDaysOfGold } from "./service";

describe("Reward Service", () => {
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
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("getUserReferrals", () => {
    it.todo("should return referrals attributed to the user with reward status fields");
    it.todo("should return an empty list when the user has no referrals");
  });

  describe("checkAndRewardAffiliate", () => {
    it.todo("should award gold days for firstLikeReceived and mark the reward as claimed");
    it.todo("should award gold days for firstConnection and mark the reward as claimed");
    it.todo("should no-op when reward type is invalid, user has no referrer, or reward was already claimed");
  });

  describe("incrementDaysOfGold", () => {
    it.todo("should extend goldUntil by the given number of days");
    it.todo("should initialize goldUntil from now when the user has no existing goldUntil");
  });
});
