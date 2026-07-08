import mongoose from "mongoose";
import User from "../user/model";

type AffiliateRewardType = "firstLikeReceived" | "firstConnection";

const isAffiliateRewardType = (rewardType: string): rewardType is AffiliateRewardType =>
  rewardType === "firstLikeReceived" || rewardType === "firstConnection";

export const getUserReferrals = async (userId: string) => {
  const userIdObjectId = new mongoose.Types.ObjectId(userId);

  const referrals = await User.aggregate([
    {
      $match: {
        referrerId: userIdObjectId,
      },
    },
    {
      $project: {
        "1day": {
          $ifNull: ["$rewards.firstLikeReceived", ""],
        },
        "7day": {
          $ifNull: ["$rewards.firstConnection", ""],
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
    const daysToReward = 1;
    await incrementDaysOfGold(user._id, daysToReward);
    await incrementDaysOfGold(user.referrerId, daysToReward);
  }

  if (rewardType === "firstConnection") {
    const daysToReward = 7;
    await incrementDaysOfGold(user.referrerId, daysToReward);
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
  //aggregate for calculating the new goldUntil.
  //updateOne doesn't allow $ifNull
  // const aggregatedResults = await User.aggregate([
  //   { $match: { _id: userId } },
  //   {
  //     $addFields: {
  //       goldUntil: {
  //         $dateAdd: {
  //           startDate: { $ifNull: ['$goldUntil', '$$NOW'] },
  //           unit: 'day',
  //           amount: numberOfDays,
  //         },
  //       },
  //     },
  //   },
  //   { $project: { goldUntil: 1, plan: 1 } },
  // ]);
  // const newGoldUntil = aggregatedResults[0].goldUntil;
  // await User.updateOne({ _id: userId }, { $set: { goldUntil: newGoldUntil } });
  // if (aggregatedResults[0].plan === 'gold') return;
  // await sendExpoPushNotification({
  //   receiverId: userId,
  //   title: 'Parabéns!',
  //   text: `Você ganhou ${numberOfDays} dia${
  //     numberOfDays > 1 ? 's' : ''
  //   } de Gold`,
  //   data: {},
  // });
};
