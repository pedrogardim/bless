import mongoose from "mongoose";
import { affiliateRewards } from "@bless/settings/reward";
import User from "../user/model";
import { sendExpoPushNotification } from "../notification/service";

type AffiliateRewardType = keyof typeof affiliateRewards;

const isAffiliateRewardType = (rewardType: string): rewardType is AffiliateRewardType =>
  rewardType in affiliateRewards;

export const getUserReferrals = async (userId: string) => {
  const userIdObjectId = new mongoose.Types.ObjectId(userId);

  const referrals = await User.aggregate<{
    _id: string;
    "1day": string | null;
    "7day": string | null;
    name: string;
    profilePic: string;
    createdAt: Date;
  }>([
    {
      $match: {
        referrerId: userIdObjectId,
      },
    },
    {
      $project: {
        _id: 1,
        "1day": {
          $ifNull: ["$rewards.firstLikeReceived", null],
        },
        "7day": {
          $ifNull: ["$rewards.firstConnection", null],
        },
        name: "$profile.firstName",
        profilePic: { $first: "$profile.images" },
        createdAt: 1,
      },
    },
  ]);

  return referrals;
};

export const checkAndRewardAffiliate = async (rewardType: string, userId: string) => {
  if (!isAffiliateRewardType(rewardType)) return;

  const user = await User.findById(userId, {
    referrerId: 1,
    rewards: 1,
  });

  if (!user?.referrerId || user.rewards?.[rewardType]) return;

  if (rewardType === "firstLikeReceived") {
    const { days } = affiliateRewards.firstLikeReceived;
    await incrementDaysOfGold(user._id, days);
    await incrementDaysOfGold(user.referrerId, days);
  }

  if (rewardType === "firstConnection") {
    const { days } = affiliateRewards.firstConnection;
    await incrementDaysOfGold(user.referrerId, days);
  }

  await User.updateOne(
    { _id: user._id },
    {
      $set: {
        [`rewards.${rewardType}`]: new Date(),
      },
    },
  );

  return;
};

export const incrementDaysOfGold = async (userId: string, numberOfDays: number) => {
  const aggregatedResults = await User.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(userId) } },
    {
      $addFields: {
        goldUntil: {
          $dateAdd: {
            startDate: { $ifNull: ["$goldUntil", "$$NOW"] },
            unit: "day",
            amount: numberOfDays,
          },
        },
      },
    },
    { $project: { goldUntil: 1, plan: 1 } },
  ]);
  const newGoldUntil = aggregatedResults[0].goldUntil;
  await User.updateOne({ _id: userId }, { $set: { goldUntil: newGoldUntil } });
  if (aggregatedResults[0].plan === "gold") return;
  await sendExpoPushNotification({
    receiverId: userId.toString(),
    title: "Parabéns!",
    text: `Você ganhou ${numberOfDays} dia${numberOfDays > 1 ? "s" : ""} de Gold`,
    data: {},
  });
};
