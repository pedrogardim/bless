import { describe, it, beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import { getTestDbUri } from "../../test/mongodb";
import User from "../user/model";
import Relation from "../relation/model";
import { getRecommendations, regenerateRecommendations } from "./service";

describe("Recommendation Service", () => {
  beforeAll(async () => {
    await mongoose.connect(getTestDbUri());
  });

  afterEach(async () => {
    await User.deleteMany({});
    await Relation.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("getRecommendations", () => {
    it.todo("should return existing recommendations enriched with affinity and distance");
    it.todo("should regenerate recommendations when the user's list is empty");
    it.todo("should throw when the user does not exist");
  });

  describe("regenerateRecommendations", () => {
    it.todo("should generate and persist recommendations matching the user's filters");
    it.todo("should exclude already swiped users and the current user from recommendations");
  });
});
