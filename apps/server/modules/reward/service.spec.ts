import { describe, it, beforeAll, afterAll, afterEach, expect, vi } from "vitest";
import mongoose from "mongoose";
import User from "../user/model";
import { getUserReferrals, checkAndRewardAffiliate, incrementDaysOfGold } from "./service";
import { faker } from "@faker-js/faker";
import { sendExpoPushNotification } from "../notification/service";

vi.mock("../notification/service", () => ({
  sendExpoPushNotification: vi.fn(),
}));

describe("Reward Service", () => {
  beforeAll(async () => {
    const testDbUri = process.env.MONGODB_TEST_URI || "REDACTED";
    await mongoose.connect(testDbUri);
  });

  afterEach(async () => {
    await User.deleteMany({});
    vi.clearAllMocks();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  describe("getUserReferrals", () => {
    it("should return referrals attributed to the user with reward status fields", async () => {
      const user = await User.create({});
      const referral1 = await User.create({
        profile: {
          firstName: faker.person.firstName(),
          images: [faker.image.url()],
        },
        referrerId: user._id,
        rewards: {
          firstLikeReceived: faker.date.recent(),
          firstConnection: faker.date.recent(),
        },
      });

      const referral2 = await User.create({
        profile: {
          firstName: faker.person.firstName(),
          images: [faker.image.url()],
        },
        referrerId: user._id,
      });

      const referrals = await getUserReferrals(user._id.toString());
      expect(referrals).toHaveLength(2);

      // Referral 1
      const getReferral1 = referrals.find((r) => r._id.toString() === referral1._id.toString());
      expect(getReferral1).toBeDefined();
      expect(getReferral1?.name).toBe(referral1.profile.firstName);
      expect(getReferral1?.profilePic).toBe(referral1.profile.images[0]);
      expect(getReferral1?.createdAt).toEqual(referral1.createdAt);
      expect(getReferral1?.["1day"]).toEqual(referral1.rewards?.firstLikeReceived);
      expect(getReferral1?.["7day"]).toEqual(referral1.rewards?.firstConnection);

      const getReferral2 = referrals.find((r) => r._id.toString() === referral2._id.toString());
      expect(getReferral2).toBeDefined();
      expect(getReferral2?.name).toBe(referral2.profile.firstName);
      expect(getReferral2?.profilePic).toBe(referral2.profile.images[0]);
      expect(getReferral2?.createdAt).toEqual(referral2.createdAt);
      expect(getReferral2?.["1day"]).toBeNull();
      expect(getReferral2?.["7day"]).toBeNull();
    });

    it("should return an empty list when the user has no referrals", async () => {
      const user = await User.create({});
      const referrals = await getUserReferrals(user._id.toString());
      expect(referrals).toHaveLength(0);
    });
  });

  describe("checkAndRewardAffiliate", () => {
    it("should award gold days for firstLikeReceived and mark the reward as claimed", async () => {
      const user = await User.create({});
      const referral = await User.create({
        referrerId: user._id,
      });

      await checkAndRewardAffiliate("firstLikeReceived", referral._id.toString());

      const getReferral = await User.findById(referral._id);
      expect(getReferral?.rewards?.firstLikeReceived).toBeDefined();
      expect(getReferral?.goldUntil).toBeDefined();
      expect(getReferral?.goldUntil?.getTime()).toBeGreaterThan(Date.now());

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeDefined();
      expect(getUser?.goldUntil?.getTime()).toBeGreaterThan(Date.now());
    });

    it("should award gold days for firstConnection and mark the reward as claimed", async () => {
      const user = await User.create({});
      const referral = await User.create({
        referrerId: user._id,
      });

      await checkAndRewardAffiliate("firstConnection", referral._id.toString());

      const getReferral = await User.findById(referral._id);
      expect(getReferral?.rewards?.firstConnection).toBeDefined();

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeDefined();
      expect(getUser?.goldUntil?.getTime()).toBeGreaterThan(Date.now());
    });

    it("should no-op when reward type is invalid", async () => {
      const user = await User.create({});
      const referral = await User.create({ referrerId: user._id });

      await checkAndRewardAffiliate("invalid", referral._id.toString());

      const getReferral = await User.findById(referral._id);
      expect(getReferral?.rewards?.firstConnection).toBeUndefined();

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeUndefined();
    });

    it("should no-op when user has no referrer", async () => {
      const user = await User.create({});
      const referral = await User.create({});

      await checkAndRewardAffiliate("firstConnection", referral._id.toString());

      const getReferral = await User.findById(referral._id);
      expect(getReferral?.goldUntil).toBeUndefined();

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeUndefined();
    });

    it("should no-op when reward was already claimed", async () => {
      const user = await User.create({});
      const referral = await User.create({
        referrerId: user._id,
        rewards: { firstConnection: faker.date.recent() },
      });

      await checkAndRewardAffiliate("firstConnection", referral._id.toString());

      const getReferral = await User.findById(referral._id);
      expect(getReferral?.goldUntil).toBeUndefined();

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeUndefined();
    });
  });

  describe("incrementDaysOfGold", () => {
    it("should extend goldUntil by the given number of days", async () => {
      const user = await User.create({});
      await incrementDaysOfGold(user._id.toString(), 7);

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeDefined();
      expect(getUser?.goldUntil?.getTime()).toBeGreaterThan(Date.now());
      const difference = getUser?.goldUntil?.getTime()! - Date.now();
      const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
      expect(days).toBe(7);
    });

    it("should initialize goldUntil from now when the user has no existing goldUntil", async () => {
      const user = await User.create({});
      await incrementDaysOfGold(user._id.toString(), 1);

      const getUser = await User.findById(user._id);
      expect(getUser?.goldUntil).toBeDefined();
      expect(getUser?.goldUntil?.getTime()).toBeGreaterThan(Date.now());
      const difference = getUser?.goldUntil?.getTime()! - Date.now();
      const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
      expect(days).toBe(1);
    });

    it("should send a push notification to the user", async () => {
      const user = await User.create({});
      await incrementDaysOfGold(user._id.toString(), 1);

      expect(sendExpoPushNotification).toHaveBeenCalledWith({
        receiverId: user._id.toString(),
        title: "Parabéns!",
        text: "Você ganhou 1 dia de Gold",
        data: {},
      });
    });

    it("should not send a push notification to the user if the user is a gold user", async () => {
      const user = await User.create({ plan: "gold" });
      await incrementDaysOfGold(user._id.toString(), 1);

      expect(sendExpoPushNotification).not.toHaveBeenCalled();
    });
  });
});
