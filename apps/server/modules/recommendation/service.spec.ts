import { describe, it, beforeAll, afterAll, afterEach, expect, vi } from "vitest";
import mongoose from "mongoose";
import User from "../user/model";
import Relation from "../relation/model";
import { getRecommendations, regenerateRecommendations } from "./service";
import { mockUser, permissiveFilters } from "@bless/types/user/mock";
import { faker } from "@faker-js/faker";
import { calculateAffinity, calculateDistance } from "../../utils/affinityScore";

describe("Recommendation Service", () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_TEST_URI || "REDACTED");
  });

  afterEach(async () => {
    await User.deleteMany({});
    await Relation.deleteMany({});
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("getRecommendations", () => {
    it("should return existing recommendations enriched with affinity and distance", async () => {
      const mockUsers = Array.from({ length: 25 }).map(() => ({
        profile: {
          gender: faker.person.gender(),
          birthday: faker.date.past(),
          children: faker.datatype.boolean(),
          interests: [
            faker.helpers.arrayElements(
              [
                ...mockUser.profile.interests,
                faker.lorem.word(),
                faker.lorem.word(),
                faker.lorem.word(),
                faker.lorem.word(),
              ],
              3,
            ),
          ],
          church: faker.helpers.arrayElement([
            mockUser.profile.church,
            faker.lorem.word(),
            faker.lorem.word(),
            faker.lorem.word(),
          ]),
        },
        location: {
          type: "Point",
          coordinates: [faker.location.longitude(), faker.location.latitude()],
        },
      }));

      const insertedUsers = await User.insertMany(mockUsers);

      const mainUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        recommendations: insertedUsers.map((user) => user._id),
        location: {
          type: "Point",
          coordinates: [faker.location.longitude(), faker.location.latitude()],
        },
        filter: permissiveFilters,
      });

      const distanceById = new Map(
        insertedUsers.map((user) => [
          user._id.toString(),
          calculateDistance(user.location.coordinates, mainUser.location.coordinates),
        ]),
      );

      const affinityById = new Map(
        insertedUsers.map((user) => [user._id.toString(), calculateAffinity(mainUser, user)]),
      );

      const recommendations = await getRecommendations(mainUser._id.toString());
      expect(recommendations).toBeDefined();
      expect(recommendations.length).toBe(insertedUsers.length);

      recommendations.forEach((recommendation) => {
        expect(recommendation.affinity).toBeDefined();
        expect(recommendation.affinity).toBe(affinityById.get(recommendation._id.toString()));

        // Mongo calculated vs geolib distance is not exact, so we allow for a small margin of error
        expect(recommendation.distance).toBeDefined();
        expect(recommendation.distance).toBeCloseTo(
          distanceById.get(recommendation._id.toString())!,
          0.5,
        );
      });
    });

    it("should regenerate recommendations when the user's list is empty", async () => {
      const mainUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        recommendations: [],
        filter: permissiveFilters,
      });

      await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        filter: permissiveFilters,
      });

      await getRecommendations(mainUser._id.toString());

      const refetchedUser = await User.findById(mainUser._id);
      expect(refetchedUser?.recommendations?.length).toBeGreaterThan(0);
    });

    it("should throw when the user does not exist", async () => {
      await expect(getRecommendations(new mongoose.Types.ObjectId().toString())).rejects.toThrow(
        "User not found",
      );
    });
  });

  describe("regenerateRecommendations", () => {
    it("should generate and persist recommendations matching the user's filters", async () => {
      const mainUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        recommendations: [],
      });

      const mismatchUsers = [
        // Distance mismatch
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          location: {
            type: "Point",
            coordinates: mainUser.location.coordinates.map((c) => c + 10),
          },
        },
        // Gender mismatch
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          profile: {
            ...mockUser.profile,
            gender: "male",
          },
        },
        // Age mismatch
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          profile: {
            ...mockUser.profile,
            birthday: faker.date.past({ years: 50 }),
          },
        },
        // Relationship mismatch
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          profile: {
            ...mockUser.profile,
            relationship: "married",
          },
        },
        // Invisible mode
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          preferences: {
            ...mockUser.preferences,
            invisibleMode: true,
          },
        },
        // Gender filter mismatch
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: {
            ...permissiveFilters,
            showGender: "female",
          },
        },

        // No images
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          profile: {
            ...mockUser.profile,
            images: [],
          },
        },

        // Match 1
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          profile: {
            ...mockUser.profile,
            images: [faker.image.url()],
            gender: "female",
            birthday: faker.date.past({ years: { min: 18, max: 30 } }),
            children: false,
            relationship: "single",
            interests: [faker.lorem.word(), faker.lorem.word(), faker.lorem.word()],
            church: mockUser.profile.church,
          },
          location: {
            type: "Point",
            coordinates: mainUser.location.coordinates.map((c) => c - 0.0001),
          },
        },

        // Match 2
        {
          ...mockUser,
          _id: new mongoose.Types.ObjectId(),
          filter: permissiveFilters,
          profile: {
            ...mockUser.profile,
            images: [faker.image.url()],
            gender: "female",
            birthday: faker.date.past({ years: { min: 18, max: 30 } }),
            children: false,
            relationship: "single",
            interests: [faker.lorem.word(), faker.lorem.word(), faker.lorem.word()],
            church: mockUser.profile.church,
          },
          location: {
            type: "Point",
            coordinates: mainUser.location.coordinates.map((c) => c - 0.0001),
          },
        },
      ];

      const insertedUsers = await User.insertMany(mismatchUsers);

      await regenerateRecommendations(mainUser);

      const refetchedUser = await User.findById(mainUser._id);
      expect(refetchedUser?.recommendations).toBeDefined();
      expect(refetchedUser?.recommendations?.length).toBe(2);
    });

    it("should exclude already swiped users and the current user from recommendations", async () => {
      const mainUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        recommendations: [],
        filter: permissiveFilters,
      });

      const swipedUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        filter: permissiveFilters,
      });

      const otherUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        filter: permissiveFilters,
      });

      await Relation.create({
        _id: mainUser._id,
        swipes: [{ uid: swipedUser._id.toString(), type: "dislike" }],
      });

      await regenerateRecommendations(mainUser);

      const refetchedUser = await User.findById(mainUser._id);
      expect(refetchedUser?.recommendations).toBeDefined();
      expect(refetchedUser?.recommendations?.length).toBe(1);
      expect(refetchedUser?.recommendations?.[0].toString()).toBe(otherUser._id.toString());
    });
  });
});
