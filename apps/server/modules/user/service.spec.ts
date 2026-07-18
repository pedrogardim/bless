import { vi, describe, it, beforeAll, afterAll, afterEach, expect } from "vitest";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import User, { DeletedUser } from "./model";
import {
  getUsers,
  getUserById,
  getUserProfile,
  addUser,
  getUserBy,
  updateUser,
  deleteUser,
  updateUserActivity,
  getRefererLink,
  isUserGold,
} from "./service";
import { mockUser } from "@bless/types/user/mock";
import Match from "../match/model";
import Relation from "../relation/model";
import { calculateAffinity, calculateDistance } from "../../utils/affinityScore";
import { deleteFolder } from "../storage/service";

vi.mock("../storage/service", () => ({
  deleteFolder: vi.fn().mockResolvedValue(undefined),
}));

describe("User Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterEach(async () => {
    await User.deleteMany({});
    await DeletedUser.deleteMany({});
    await Match.deleteMany({});
    await Relation.deleteMany({});
    vi.clearAllMocks();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("getUsers", () => {
    it("should return paginated users matching search and filters", async () => {
      const mockUsers = Array.from({ length: 25 }).map(() => ({
        profile: {
          firstName: faker.person.firstName(),
          lastName: faker.person.lastName(),
          bio: faker.lorem.paragraph(),
          faithDescription: faker.lorem.paragraph(),
          images: [faker.image.url()],
          gender: faker.person.gender(),
          birthday: faker.date.past(),
          children: faker.datatype.boolean(),
          interests: [faker.lorem.word()],
          church: faker.lorem.word(),
          maritalStatus: faker.lorem.word(),
          drinkingHabits: faker.lorem.word(),
        },
        email: faker.internet.email(),
        password: faker.internet.password(),
        createdAt: faker.date.past(),
        energyLevel: faker.number.int({ min: 1, max: 100 }),
      }));

      await User.insertMany(mockUsers);

      const users = await getUsers({
        search: "",
        filter: undefined,
        page: 0,
        limit: 10,
      });

      expect(users.results.length).toBe(10);
      expect(users.total).toBe(25);
      expect(users.page).toBe(0);
      expect(users.limit).toBe(10);
      expect(users.count).toBe(10);

      const mockByEmail = new Map(mockUsers.map((user) => [user.email, user]));
      for (const result of users.results) {
        const mockUser = mockByEmail.get(result.email);
        expect(mockUser).toBeDefined();
        expect(result.profile.firstName).toBe(mockUser!.profile.firstName);
        expect(result.profile.lastName).toBe(mockUser!.profile.lastName);
        expect(result.profile.bio).toBe(mockUser!.profile.bio);
        expect(result.profile.faithDescription).toBe(mockUser!.profile.faithDescription);
        expect(result.profile.images).toEqual(mockUser!.profile.images);
        expect(result.profile.gender).toBe(mockUser!.profile.gender);
        expect(result.profile.birthday).toEqual(mockUser!.profile.birthday);
        expect(result.profile.children).toBe(mockUser!.profile.children);
      }
    });

    it("should return an empty result set when no users match", async () => {
      const users = await getUsers({
        search: "",
        filter: undefined,
        page: 1,
        limit: 10,
      });
      expect(users.results.length).toBe(0);
    });
  });

  describe("getUserById", () => {
    it("should return the user for a valid id", async () => {
      const createdUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      const user = await getUserById(createdUser._id.toString());
      expect(user).toBeDefined();
      expect(user!.profile.firstName).toBe(mockUser.profile.firstName);
      expect(user!.profile.lastName).toBe(mockUser.profile.lastName);
      expect(user!.profile.bio).toBe(mockUser.profile.bio);
      expect(user!.profile.faithDescription).toBe(mockUser.profile.faithDescription);
      expect(user!.profile.images).toEqual(mockUser.profile.images);
      expect(user!.profile.gender).toBe(mockUser.profile.gender);
      expect(user!.profile.birthday).toEqual(mockUser.profile.birthday);
      expect(user!.profile.children).toBe(mockUser.profile.children);
      expect(user!.email).toBe(mockUser.email);
      expect(user!.createdAt).toEqual(mockUser.createdAt);
      expect(user!.energyLevel).toBe(mockUser.energyLevel);
    });
  });

  describe("getUserProfile", () => {
    it("should return the profile enriched with affinity, distance, and matchesCount", async () => {
      const { _id: _, ...userBase } = mockUser;

      // São Paulo center and a point ~5km east — known distance for assertions
      const viewerCoordinates: [number, number] = [-46.633308, -23.55052];
      const targetCoordinates: [number, number] = [-46.584, -23.55052];

      // Viewer (id): profile is scored against target's filters by getUserProfile
      const viewer = await User.create({
        ...userBase,
        email: "redacted@example.com",
        profile: {
          ...userBase.profile,
          gender: "male",
          birthday: new Date("2000-01-01"), // age ~26
          children: false,
          church: "Baptist",
          interests: ["reading", "traveling", "cooking"],
        },
        filter: {
          ...userBase.filter,
          showGender: "female",
          ageRange: [18, 40],
          distance: 50,
          relationship: "any",
          children: "any",
        },
        location: { type: "Point", coordinates: viewerCoordinates },
      });

      // Target (targetId): their filters drive affinity; shared church + 2 shared interests
      // Expected affinity via calculateAffinity(target, viewer):
      //   gender(+10) age(+10) distance(+10) relationship(+10) children(+10)
      //   church(+10) interests reading(+10) cooking(+10) = 80
      const target = await User.create({
        ...userBase,
        email: "redacted@example.com",
        profile: {
          ...userBase.profile,
          gender: "female",
          birthday: new Date("1998-06-15"),
          children: false,
          church: "Baptist",
          interests: ["reading", "cooking", "yoga"],
        },
        filter: {
          ...userBase.filter,
          showGender: "male",
          ageRange: [18, 35],
          distance: 50,
          relationship: "any",
          children: "no_children",
        },
        location: { type: "Point", coordinates: targetCoordinates },
      });

      await Match.create({
        match: [viewer._id.toString(), target._id.toString()],
        createdAt: faker.date.past(),
        lastMessage: null,
        deleted: false,
        isInstant: false,
      });

      const profile = await getUserProfile({
        id: target._id.toString(),
        targetId: viewer._id.toString(),
      });

      const expectedAffinity = calculateAffinity(target, viewer);
      const expectedDistance = calculateDistance(viewerCoordinates, targetCoordinates);

      expect(profile).toBeDefined();
      expect(expectedAffinity).toBe(80);
      expect(profile!.affinity).toBe(expectedAffinity);
      expect(profile!.distance).toBeCloseTo(expectedDistance, 5);
      expect(profile!.matchesCount).toBe(1);
    });

    it("should handle missing user or target user gracefully", async () => {
      const viewer = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      const profile = await getUserProfile({
        id: "888888888888888888888888", // Non-existent user id
        targetId: viewer._id.toString(),
      });

      expect(profile).toBeNull();
    });
  });

  describe("addUser", () => {
    it("should create a new user with createdAt set", async () => {
      const user = await addUser({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });
      expect(user).toBeDefined();
      expect(user!.profile.firstName).toBe(mockUser.profile.firstName);
      expect(user!.profile.lastName).toBe(mockUser.profile.lastName);
      expect(user!.profile.bio).toBe(mockUser.profile.bio);
      expect(user!.profile.faithDescription).toBe(mockUser.profile.faithDescription);
      expect(user!.profile.images).toEqual(mockUser.profile.images);
      expect(user!.createdAt).toBeDefined();
    });
  });

  describe("getUserBy", () => {
    it("should return the user matching the given key and value", async () => {
      await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      const userByEmail = await getUserBy({ key: "email", value: mockUser.email });
      expect(userByEmail).toBeDefined();
      expect(userByEmail!.profile.firstName).toBe(mockUser.profile.firstName);
      expect(userByEmail!.profile.lastName).toBe(mockUser.profile.lastName);
      expect(userByEmail!.profile.bio).toBe(mockUser.profile.bio);

      const userByFirstName = await getUserBy({
        key: "profile.firstName",
        value: mockUser.profile.firstName,
      });

      expect(userByFirstName).toBeDefined();
      expect(userByFirstName!.profile.firstName).toBe(mockUser.profile.firstName);
      expect(userByFirstName!.profile.lastName).toBe(mockUser.profile.lastName);
      expect(userByFirstName!.profile.bio).toBe(mockUser.profile.bio);
    });

    it("should return null when no user matches", async () => {
      const user = await getUserBy({ key: "email", value: "redacted@example.com" });
      expect(user).toBeNull();
    });
  });

  describe("updateUser", () => {
    it("should update user fields and refresh lastActivityAt", async () => {
      const createdUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      const updatedUser = await updateUser({
        id: createdUser._id.toString(),
        data: {
          profile: {
            ...mockUser.profile,
            firstName: "New Name",
          },
        },
      });

      expect(updatedUser).toBeDefined();
      expect(updatedUser!.profile.firstName).toBe("New Name");
      expect(updatedUser!.lastActivityAt).toBeDefined();
    });

    it("should upsert a user when upsert is true and the id does not exist", async () => {
      const updatedUser = await updateUser({
        id: "111111111111111111111111",
        data: { ...mockUser, _id: undefined },
        upsert: true,
      });

      expect(updatedUser).toBeDefined();
      expect(updatedUser!.profile.firstName).toBe(mockUser.profile.firstName);
    });

    it("should ignore client-provided energyLevel and award profile completion energy server-side", async () => {
      const createdUser = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        energyLevel: 50,
        rewards: {
          ...mockUser.rewards,
          completedBio: false,
          maritalStatus: false,
          drinkingHabits: false,
          extraImages: false,
          extraInterests: false,
        },
        profile: {
          ...mockUser.profile,
          bio: "",
          maritalStatus: "",
          drinkingHabits: "",
          images: ["one"],
          interests: ["a"],
        },
      });

      const updatedUser = await updateUser({
        id: createdUser._id.toString(),
        data: {
          // @ts-expect-error — clients must not be able to set energyLevel
          energyLevel: 100,
          profile: {
            ...mockUser.profile,
            bio: "Completed bio",
            maritalStatus: "single",
            drinkingHabits: "none",
            images: ["one", "two", "three"],
            interests: ["a", "b", "c", "d", "e"],
          },
        },
      });

      // 50 + bio(10) + marital(10) + drinking(10) + images(30) + interests(30) = 140 → capped at 100
      expect(updatedUser!.energyLevel).toBe(100);
      expect(updatedUser!.rewards?.completedBio).toBe(true);
      expect(updatedUser!.rewards?.maritalStatus).toBe(true);
      expect(updatedUser!.rewards?.drinkingHabits).toBe(true);
      expect(updatedUser!.rewards?.extraImages).toBe(true);
      expect(updatedUser!.rewards?.extraInterests).toBe(true);
    });
  });

  describe("deleteUser", () => {
    it("should remove the user and related matches, relations, and images, and archive to DeletedUser", async () => {
      const user = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      await Match.create({
        match: [user._id, "666666666666666666666666"],
        createdAt: faker.date.past(),
        lastMessage: null,
      });

      await Relation.create({
        _id: user._id,
        swipes: [{ uid: "666666666666666666666666", type: "like" }],
        createdAt: faker.date.past(),
      });

      await deleteUser(user._id.toString());

      const deletedUser = await DeletedUser.findOne({ _id: user._id });
      expect(deletedUser).toBeDefined();
      expect(deletedUser!.id).toBe(user._id.toString());

      const userExists = await User.exists({ _id: user._id });
      expect(userExists).toBeNull();

      const matchExists = await Match.exists({ match: user._id.toString() });
      expect(matchExists).toBeNull();

      const relationExists = await Relation.exists({ _id: user._id.toString() });
      expect(relationExists).toBeNull();

      expect(deleteFolder).toHaveBeenCalledWith(`users/${user._id.toString()}/`);
    });

    it("should handle deleting a user with no matches or relations", async () => {
      const user = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });

      await deleteUser(user._id.toString());

      const deletedUser = await DeletedUser.findOne({ _id: user._id });
      expect(deletedUser).toBeDefined();

      const userExists = await User.exists({ _id: user._id });
      expect(userExists).toBeNull();
    });
  });

  describe("updateUserActivity", () => {
    it("should update lastActivityAt for an existing user", async () => {
      const user = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
        lastActivityAt: faker.date.past(),
      });

      await updateUserActivity(user._id.toString());

      const updatedUser = await User.findOne({ _id: user._id });
      expect(updatedUser).toBeDefined();
      expect(updatedUser!.lastActivityAt).toBeDefined();
      expect(+updatedUser!.lastActivityAt!).toBeGreaterThan(+user.lastActivityAt!);
    });

    it("should no-op when the user id does not exist", async () => {
      const result = await updateUserActivity("111111111111111111111111");
      expect(result.matchedCount).toBe(0);
      expect(result.modifiedCount).toBe(0);
    });
  });

  describe("getRefererLink", () => {
    it("should return a referral deep link containing the user id", async () => {
      const user = await User.create({
        ...mockUser,
        _id: new mongoose.Types.ObjectId(),
      });
      const refererLink = await getRefererLink(user._id.toString());
      expect(refererLink).toBeDefined();
      expect(refererLink).toContain(user._id.toString());
    });
  });

  describe("isUserGold", () => {
    it("should return true for paid gold or temporary goldUntil users", async () => {
      const user1 = await User.create({ plan: "gold" });
      const isGold = await isUserGold(user1._id.toString());
      expect(isGold).toBe(true);

      const user2 = await User.create({ goldUntil: faker.date.future() });
      const isGold2 = await isUserGold(user2._id.toString());
      expect(isGold2).toBe(true);
    });
    it("should return false for non-gold users or missing users", async () => {
      const user = await User.create({ plan: "free" });
      const isGold = await isUserGold(user._id.toString());
      expect(isGold).toBe(false);

      const isGoldMissingUser = await isUserGold("111111111111111111111111");
      expect(isGoldMissingUser).toBe(false);
    });
  });
});
