import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import redis from "../../utils/redis";
import Relation from "./model";
import {
  listRelations,
  saveRelation,
  getRelationBack,
  undoRelation,
  getReceivedLikes,
  switchRelationType,
  onSwitchRelationType,
} from "./service";

describe("Relation Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
    if (redis.status !== "ready") {
      await redis.connect();
    }
    await redis.ping();
  });

  afterEach(async () => {
    await Relation.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
    redis.disconnect();
  });

  describe("listRelations", () => {
    it.todo("should return swipes of the given type with user details and no existing match");
    it.todo("should respect limit and skip pagination");
  });

  describe("saveRelation", () => {
    it.todo("should persist a swipe and return energyLeft");
    it.todo("should create a match when the relation is mutual like or superlike");
    it.todo("should return blocked when the user has insufficient energy");
  });

  describe("getRelationBack", () => {
    it.todo("should return the reciprocal swipe type when it exists");
    it.todo("should return undefined when there is no reciprocal swipe");
  });

  describe("undoRelation", () => {
    it.todo("should remove the swipe and restore the recommendation for gold users");
    it.todo("should return blocked when the user is not gold");
  });

  describe("getReceivedLikes", () => {
    it.todo("should return likes received by the user that are not yet matched");
    it.todo("should return an empty list when there are no unmatched likes");
  });

  describe("switchRelationType", () => {
    it.todo("should update the swipe type for the given relation and user");
    it.todo("should upsert when the swipe entry does not exist");
  });

  describe("onSwitchRelationType", () => {
    it.todo("should update the swipe type for the given relation and user");
    it.todo("should upsert when the swipe entry does not exist");
  });
});
