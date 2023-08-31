import User from '../models/userModel.js';
import { sendExpoPushNotification } from './pushController.js';

export const checkAndRewardAffiliate = async (rewardType, userId) => {
  const user = await User.findById(userId, {
    isRewardCompleted: `$rewards.${rewardType}`,
    referrerId: 1,
  });

  if (user.isRewardCompleted || !user.referrerId) return;

  const daysToReward = rewardType === 'firstConnection' ? 7 : 1;

  if (rewardType === 'firstLikeReceived') {
    await incrementDaysOfGold(user._id, daysToReward);
  }

  await incrementDaysOfGold(user.referrerId, daysToReward);

  //TODO FIX: updateOne returning { acknowledged: false }

  const res = await User.updateOne(
    { _id: user._id },
    {
      $set: {
        [`rewards.${rewardType}`]: true,
      },
    },
  );

  console.log(res);

  return;
};

export const incrementDaysOfGold = async (userId, numberOfDays) => {
  //aggregate for calculating the new goldUntil.
  //updateOne doesn't allow $ifNull

  const aggregatedResults = await User.aggregate([
    { $match: { _id: userId } },
    {
      $addFields: {
        goldUntil: {
          $dateAdd: {
            startDate: { $ifNull: ['$goldUntil', '$$NOW'] },
            unit: 'day',
            amount: numberOfDays,
          },
        },
      },
    },
    { $project: { goldUntil: 1 } },
  ]);

  const newGoldUntil = aggregatedResults[0].goldUntil;

  await User.updateOne({ _id: userId }, { $set: { goldUntil: newGoldUntil } });

  await sendExpoPushNotification({
    receiverId: userId,
    title: 'Parabéns!',
    text: `Você ganhou ${numberOfDays} dia${
      numberOfDays > 1 ? 's' : ''
    } de Gold`,
    data: {},
  });
};
