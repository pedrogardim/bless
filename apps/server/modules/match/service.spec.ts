import { vi, describe, it, beforeAll, afterAll, afterEach, expect } from "vitest";
import mongoose from "mongoose";
import Match from "./model";
import User from "../user/model";
import Message from "../message/model";
import Relation from "../relation/model";
import { saveMatch, resetUserMatches, deleteMatch, getByUserId } from "./service";
import { energyActions } from "@bless/settings/energy";
import { checkAndRewardAffiliate } from "../reward/service";
import { saveRelation } from "../relation/service";

vi.mock("../reward/service", () => ({
  checkAndRewardAffiliate: vi.fn(),
}));

vi.mock("../storage/service", () => ({
  deleteFolder: vi.fn().mockResolvedValue(undefined),
}));

describe("Match Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterEach(async () => {
    await Match.deleteMany({});
    await User.deleteMany({});
    await Relation.deleteMany({});
    await Message.deleteMany({});

    vi.clearAllMocks();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("saveMatch", () => {
    it("should create a match between two users and increase their energy", async () => {
      const user1 = await User.create({
        email: "user1@example.com",
        energyLevel: 50,
        password: "password",
      });

      const user2 = await User.create({
        email: "user2@example.com",
        energyLevel: 50,
        password: "password",
      });

      const match = await saveMatch(user1.id, { itemId: user2.id, isInstant: false });
      expect(match).toBeDefined();

      const retrievedMatch = await Match.findById(match.id).lean();

      expect(retrievedMatch?._id.toString()).toEqual(match._id.toString());

      const matchIds = retrievedMatch?.match.map((id) => id.toString());
      expect(matchIds).toEqual([user1.id, user2.id]);
      expect(retrievedMatch?.createdAt).toBeDefined();
      expect(retrievedMatch?.lastMessage).toEqual({
        text: "",
        createdAt: expect.any(Date),
      });

      expect(retrievedMatch?.isInstant).toBe(false);

      const user1Updated = await User.findById(user1.id);
      const user2Updated = await User.findById(user2.id);

      expect(user1Updated?.energyLevel).toBe(50 + energyActions.newConnection.value);
      expect(user2Updated?.energyLevel).toBe(50 + energyActions.newConnection.value);

      expect(checkAndRewardAffiliate).toHaveBeenCalledWith("firstConnection", user1.id);
      expect(checkAndRewardAffiliate).toHaveBeenCalledWith("firstConnection", user2.id);
    });

    it("should mark the match as instant when isInstant is true", async () => {
      const user1 = await User.create({
        email: "user1@example.com",
        energyLevel: 50,
        password: "password",
      });

      const user2 = await User.create({
        email: "user2@example.com",
        energyLevel: 50,
        password: "password",
      });

      const match = await saveMatch(user1.id, { itemId: user2.id, isInstant: true });
      expect(match).toBeDefined();

      const retrievedMatch = await Match.findById(match.id).lean();
      expect(retrievedMatch?.isInstant).toBe(true);
    });
  });

  describe("resetUserMatches", () => {
    it("should delete all matches belonging to the user", async () => {
      const mainUser = await User.create({
        email: "mainuser@example.com",
        energyLevel: 100,
        password: "password",
      });

      const user1 = await User.create({
        email: "user1@example.com",
        password: "password",
      });

      const user2 = await User.create({
        email: "user2@example.com",
        password: "password",
      });

      await saveRelation(mainUser.id, user1.id, "like");
      await saveRelation(mainUser.id, user2.id, "like");

      await saveMatch(mainUser.id, { itemId: user1.id, isInstant: false });
      await saveMatch(mainUser.id, { itemId: user2.id, isInstant: false });

      const userMaches = await Match.find({ match: mainUser._id }).lean();
      expect(userMaches.length).toBe(2);

      const deletedMatches = await resetUserMatches(mainUser.id);
      expect(deletedMatches.length).toBe(2);

      const userMachesAfter = await Match.find({ match: mainUser._id }).lean();
      expect(userMachesAfter.length).toBe(0);
    });

    it("should return an empty list when the user has no matches", async () => {
      const user = await User.create({
        email: "user@example.com",
        password: "password",
      });

      const matches = await resetUserMatches(user.id);
      expect(matches.length).toBe(0);
    });

    it("should return an empty list when the user is not found", async () => {
      const matches = await resetUserMatches("888888888888888888888811");
      expect(matches.length).toBe(0);
    });
  });

  describe("deleteMatch", () => {
    it("should remove the match, its messages, and related chat files", async () => {
      const user = await User.create({
        email: "user@example.com",
        energyLevel: 100,
        password: "password",
      });

      const targetUser = await User.create({
        email: "targetuser@example.com",
        password: "password",
      });

      await saveRelation(user.id, targetUser.id, "like");

      await saveMatch(user.id, { itemId: targetUser.id, isInstant: false });

      const match = await Match.findOne({ match: user._id });
      expect(match).toBeDefined();

      await Message.create({
        conversationId: match?.id!,
        content: "Hello",
        createdAt: new Date(),
      });

      await Message.create({
        conversationId: match?.id!,
        content: "Hello",
        createdAt: new Date(),
      });

      const messages = await Message.find({ conversationId: match?.id! });
      expect(messages.length).toBe(2);

      const deletedMatch = await deleteMatch(match?.id!, user.id, targetUser.id);
      expect(deletedMatch).toBeDefined();
      expect(deletedMatch.deletedMessages.length).toBe(2);
      expect(deletedMatch.deletedMatch).toBeDefined();

      const messagesAfter = await Message.find({ conversationId: match?.id! });
      expect(messagesAfter.length).toBe(0);

      const userMachesAfter = await Match.find({ match: user._id }).lean();
      expect(userMachesAfter.length).toBe(0);
    });

    it("should switch the relation type to dislike", async () => {
      const mainUser = await User.create({
        email: "mainuser@example.com",
        energyLevel: 100,
        password: "password",
      });

      const targetUser = await User.create({
        email: "targetuser@example.com",
        password: "password",
      });

      await saveRelation(mainUser.id, targetUser.id, "like");

      const match = await saveMatch(mainUser.id, { itemId: targetUser.id, isInstant: false });

      await deleteMatch(match?.id!, mainUser.id, targetUser.id);

      const relation = await Relation.findOne({ _id: mainUser._id });
      expect(relation).toBeDefined();
      expect(relation?.swipes[0].type!).toBe("dislike");
    });
  });

  describe("getByUserId", () => {
    it("should return the user's matches with counterpart profile data sorted by last message", async () => {
      const mainUser = await User.create({
        email: "mainuser@example.com",
        energyLevel: 100,
        password: "password",
      });

      const user1 = await User.create({
        email: "user1@example.com",
        password: "password",
      });

      const user2 = await User.create({
        email: "user2@example.com",
        password: "password",
      });

      await saveRelation(mainUser.id, user1.id, "like");
      await saveRelation(mainUser.id, user2.id, "like");

      const match1 = await saveMatch(mainUser.id, { itemId: user1.id, isInstant: false });
      const match2 = await saveMatch(mainUser.id, { itemId: user2.id, isInstant: false });

      await Match.updateOne(
        { _id: match1._id },
        { $set: { "lastMessage.createdAt": new Date(Date.now() - 10000) } }
      );

      const matches = await getByUserId(mainUser.id);

      expect(matches.length).toBe(2);
      expect(matches[0].userData._id.toString()).toBe(user2.id.toString());
      expect(matches[0].lastMessage.createdAt).toBeDefined();

      expect(matches[1].userData._id.toString()).toBe(user1.id.toString());
      expect(matches[1].lastMessage.createdAt).toBeDefined();
    });
    
    it ("should return an empty list when the user has no matches", async () => {
      const user = await User.create({
        email: "user@example.com",
        password: "password",
      });

      const matches = await getByUserId(user.id);
      expect(matches.length).toBe(0);
    });
  });
});
