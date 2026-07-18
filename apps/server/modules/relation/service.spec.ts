import { describe, it, beforeAll, afterAll, afterEach, beforeEach, expect, vi } from "vitest";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";

import Relation from "./model";
import User from "../user/model";
import Match from "../match/model";
import {
  listRelations,
  saveRelation,
  getRelationBack,
  undoRelation,
  getReceivedLikes,
  switchRelationType,
} from "./service";
import { mockUser } from "@bless/types/user/mock";
import { energyActions } from "@bless/settings/energy";
import { deleteMatch, saveMatch } from "../match/service";

vi.mock("../match/service", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../match/service")>();
  return {
    ...actual,
    deleteMatch: vi.fn().mockResolvedValue(undefined),
  };
});

describe("Relation Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterEach(async () => {
    await Relation.deleteMany({});
    await User.deleteMany({});
    await Match.deleteMany({});
    vi.clearAllMocks();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("listRelations", () => {
    it("should return swipes of the given type with user details and no existing match", async () => {
      const user = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });

      const users = Array.from({ length: 100 }, () => ({
        _id: new mongoose.Types.ObjectId(),
      }));

      await User.insertMany(users);

      await Relation.create({
        _id: user._id,
        swipes: users.map((user) => ({
          uid: user._id,
          type: faker.helpers.arrayElement(["like", "dislike", "superlike"]),
        })),
      });

      const relations = await listRelations(user._id.toString(), "like");

      expect(relations).toBeDefined();
      expect(relations.length).toBe(10);
      expect(relations[0].userData._id).toBeTypeOf("string");
      expect(relations[0].type).toBeOneOf(["like", "superlike"]);

      const relationsDislike = await listRelations(user._id.toString(), "dislike");

      expect(relationsDislike).toBeDefined();
      expect(relationsDislike.length).toBe(10);
      expect(relationsDislike[0].userData._id).toBeTypeOf("string");
      expect(relationsDislike[0].type).toBe("dislike");
    });

    it("should respect limit and skip pagination", async () => {
      const user = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });

      const users = Array.from({ length: 100 }, () => ({
        _id: new mongoose.Types.ObjectId(),
      }));

      await User.insertMany(users);

      await Relation.create({
        _id: user._id,
        swipes: users.map((user) => ({
          uid: user._id,
          type: "like",
        })),
      });

      // Limit 10
      const relations = await listRelations(user._id.toString(), "like", 10, 10);
      expect(relations).toBeDefined();
      expect(relations.length).toBe(10);

      // Skip to the last 5
      const relations2 = await listRelations(user._id.toString(), "like", 10, 95);
      expect(relations2).toBeDefined();
      expect(relations2.length).toBe(5);
    });
  });

  describe("saveRelation", () => {
    it("should persist a swipe and return energyLeft", async () => {
      const user = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });
      const user2 = await User.create({});

      const { energyLeft, likeBack, matchId } = await saveRelation(
        user._id.toString(),
        user2._id.toString(),
        "like",
      );

      expect(energyLeft).toBeDefined();
      expect(energyLeft).toBe(mockUser.energyLevel! + energyActions.like.value);
      expect(likeBack).toBe(false);
      expect(matchId).toBeNull();

      const relation = await Relation.findOne({ _id: user._id, "swipes.uid": user2._id });
      expect(relation).toBeDefined();
      expect(relation?.swipes.length).toBe(1);
      expect(relation?.swipes[0].type).toBe("like");
      expect(relation?.swipes[0].createdAt).toBeInstanceOf(Date);
    });

    it("should create a match when the relation is mutual like or superlike", async () => {
      const user = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });
      const user2 = await User.create({});

      await Relation.create({
        _id: user2._id,
        swipes: [{ uid: user._id, type: "like" }],
      });

      const { likeBack, matchId } = await saveRelation(
        user._id.toString(),
        user2._id.toString(),
        "like",
      );

      expect(likeBack).toBe(true);
      expect(matchId).toBeDefined();
      expect(matchId).toBeInstanceOf(mongoose.Types.ObjectId);

      const match = await Match.findOne({ _id: matchId });
      expect(match).toBeDefined();
      expect(match?.match.length).toBe(2);
      expect(match?.match[0].toString()).toBe(user._id.toString());
      expect(match?.match[1].toString()).toBe(user2._id.toString());
    });

    it("should return blocked when the user has insufficient energy", async () => {
      const user = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        energyLevel: 0,
      });
      const user2 = await User.create({});

      await Relation.create({
        _id: user._id,
        swipes: [],
      });

      const { blocked } = await saveRelation(user._id.toString(), user2._id.toString(), "like");

      expect(blocked).toBe(true);

      const relation = await Relation.findOne({ _id: user._id });
      expect(relation).toBeDefined();
      expect(relation?.swipes.length).toBe(0);
    });
  });

  describe("getRelationBack", () => {
    it("should return the reciprocal swipe type when it exists", async () => {
      const user1 = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });
      const user2 = await User.create({});

      await Relation.create({
        _id: user1._id,
        swipes: [{ uid: user2._id, type: "like" }],
      });

      const relationBack = await getRelationBack(user1._id.toString(), user2._id.toString());
      expect(relationBack).toBeDefined();
      expect(relationBack).toBe("like");
    });

    it("should return undefined when there is no reciprocal swipe", async () => {
      const user1 = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });
      const user2 = await User.create({});

      const relationBack = await getRelationBack(user1._id.toString(), user2._id.toString());
      expect(relationBack).toBeUndefined();
    });

    it("should return undefined when one or both of the users does not exist", async () => {
      const relationBack = await getRelationBack(
        new mongoose.Types.ObjectId().toString(),
        new mongoose.Types.ObjectId().toString(),
      );
      expect(relationBack).toBeUndefined();
    });
  });

  describe("undoRelation", () => {
    it("should remove the swipe and restore the recommendation for gold users", async () => {
      const user = await User.create({
        // ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        plan: "gold",
      });

      const user2 = await User.create({
        // ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      await Relation.create({
        _id: user._id,
        swipes: [{ uid: user2._id, type: "like" }],
      });

      const match = await Match.create({
        match: [user._id, user2._id],
      });

      const { blocked } = await undoRelation(user._id.toString(), user2._id.toString());
      expect(blocked).toBe(false);

      const relation = await Relation.findOne({ _id: user._id });
      expect(relation).toBeDefined();
      expect(relation?.swipes.length).toBe(0);

      expect(deleteMatch).toHaveBeenCalledWith(
        match._id.toString(),
        user._id.toString(),
        user2._id.toString(),
      );

      const recommendation = await User.findOne({ _id: user._id, recommendations: user2._id });
      expect(recommendation).toBeDefined();
    });

    it("should return blocked when the user is not gold", async () => {
      const user = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        plan: "free",
      });

      const user2 = await User.create({});

      await Relation.create({
        _id: user._id,
        swipes: [{ uid: user2._id, type: "like" }],
      });

      const { blocked } = await undoRelation(user._id.toString(), user2._id.toString());
      expect(blocked).toBe(true);

      const relation = await Relation.findOne({ _id: user._id });
      expect(relation).toBeDefined();
      expect(relation?.swipes.length).toBe(1);

      const recommendation = await User.findOne({ _id: user._id, recommendations: user2._id });
      expect(recommendation).toBeNull();
    });
  });

  describe("getReceivedLikes", () => {
    it("should return likes received by the user that are not yet matched", async () => {
      const user = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });

      const user2 = await User.create({});
      const user3 = await User.create({});

      await Relation.create({
        _id: user2._id,
        swipes: [{ uid: user._id, type: "like" }],
      });

      // This relation will not be returned because the user is already matched
      await Relation.create({
        _id: user3._id,
        swipes: [{ uid: user._id, type: "like" }],
      });

      await Match.create({
        match: [user._id, user3._id],
      });

      const receivedLikes = await getReceivedLikes(user._id.toString());
      expect(receivedLikes).toBeDefined();
      expect(receivedLikes.length).toBe(1);
      expect(receivedLikes[0].createdAt).toBeInstanceOf(Date);
      expect(receivedLikes[0].userData._id.toString()).toBe(user2._id.toString());
      expect(receivedLikes[0].relation.uid.toString()).toBe(user._id.toString());
      expect(receivedLikes[0].relation.type).toBe("like");
    });

    it("should return an empty list when there are no unmatched likes", async () => {
      const user = await User.create({ ...mockUser, _id: new mongoose.Types.ObjectId() });
      const receivedLikes = await getReceivedLikes(user._id.toString());
      expect(receivedLikes).toBeDefined();
      expect(receivedLikes.length).toBe(0);
    });
  });

  describe("switchRelationType", () => {
    it("should update the swipe type for the given relation and user", async () => {
      const user = await User.create({});
      const user2 = await User.create({});

      await Relation.create({
        _id: user._id,
        swipes: [{ uid: user2._id, type: "like" }],
      });

      await switchRelationType(user._id.toString(), user2._id.toString(), "dislike");
      const relation = await Relation.findOne({ _id: user._id });
      expect(relation).toBeDefined();
      expect(relation?.swipes.length).toBe(1);
      expect(relation?.swipes[0].type).toBe("dislike");
    });

    it("should return null when the swipe entry does not exist", async () => {
      const user = await User.create({});
      const user2 = await User.create({});

      const result = await switchRelationType(user._id.toString(), user2._id.toString(), "dislike");
      expect(result).toBeNull();
    });
  });
});
