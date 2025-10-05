import mongoose from "mongoose";
import User from "../../modules/user/model";
import { sendExpoPushNotification } from "./pushController.js";

export const getUserReferrals = async (req, reply) => {
  let userId = req.params.id;

  userId = mongoose.Types.ObjectId(userId);

  const referrals = await User.aggregate([
    {
      $match: {
        referrerId: userId,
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

export const checkAndRewardAffiliate = async (rewardType, userId) => {
  const user = await User.findById(userId, {
    isRewardCompleted: `$rewards.${rewardType}`,
    referrerId: 1,
  });

  if (user.isRewardCompleted || !user.referrerId) return;

  if (!(rewardType === "firstLikeReceived" || rewardType === "firstConnection")) return;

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
    }
  );

  return;
};

export const incrementDaysOfGold = async (userId, numberOfDays) => {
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
