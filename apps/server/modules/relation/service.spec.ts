import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import mongoose from "mongoose";
import User from "../user/model";
import { saveRelation } from "./service";
import Match from "../match/model";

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

  describe("saveRelation()", () => {
    it("should successfully save a relation", async () => {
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

      const result = await saveRelation(user1._id, user2._id, "like");

      expect(result).toBeDefined();

      // Retrieve the match from the database
      const match = await Match.findById(result.matchId);

      expect(match).toBeDefined();
    });
  });
});
