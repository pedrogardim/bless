import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import mongoose from "mongoose";
import User from "../user/model";
import { saveMatch } from "./service";
import { energyActions } from "@bless/settings/energy";
import { User as IUser } from "@bless/types/user/type";
import Match, { MatchDocument } from "./model";

describe("Match Service Integration Tests", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe("saveMatch()", () => {
    it("should successfully save a match", async () => {
      const user1 = await User.create({
        name: "User 1",
        email: "redacted@example.com",
        energyLevel: 50,
        plan: "standard",
        createdAt: new Date(),
      });

      const user2 = await User.create({
        name: "User 2",
        email: "redacted@example.com",
        energyLevel: 50,
        plan: "standard",
        createdAt: new Date(),
      });

      const result = await saveMatch(user1._id, { itemId: user2._id, isInstant: false });

      expect(result).toBeDefined();

      // Retrieve the match from the database
      const match = await Match.findById(result._id);

      expect(match).toBeDefined();
      expect(match?.match).toBeDefined();
      expect(match?.match.length).toBe(2);
      expect(match?.match[0].toString()).toBe(user1._id.toString());
      expect(match?.match[1].toString()).toBe(user2._id.toString());

      const updatedUser1 = await User.findById(user1._id);
      const updatedUser2 = await User.findById(user2._id);

      expect(updatedUser1?.energyLevel).toBe(50 + energyActions.newConnection.value);
      expect(updatedUser2?.energyLevel).toBe(50 + energyActions.newConnection.value);
    });
  });
});
