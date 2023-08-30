import User from '../models/userModel.js';
import { sendExpoPushNotification } from './pushController.js';

export const checkAndRewardAffiliate = async (rewardType, userId) => {
  const user = await User.findById(userId, {
    isRewardCompleted: `$rewards.${rewardType}`,
    referrerId: 1,
    expoPushTokens: 1,
  });

  if (user.isRewardCompleted || !user.referrerId) return;

  const daysToReward = rewardType === 'firstConnection' ? 7 : 1;

  if (rewardType === 'firstLikeReceived') {
    await incrementDaysOfGold(user._id, daysToReward);
  }

  await incrementDaysOfGold(user.referrerId, daysToReward);

  await User.updateOne(
    { _id: user._id },
    {
      $set: {
        [`rewards.${rewardType}`]: true,
      },
    },
  );
  return;
};

export const incrementDaysOfGold = async (userId, numberOfDays) => {
  await User.updateOne(
    { _id: userId },
    {
      $set: {
        goldUntil: {
          $dateAdd: {
            startDate: '$goldUntil',
            unit: 'day',
            amount: numberOfDays,
          },
        },
      },
    },
  );

  await sendExpoPushNotification({
    receiverId: userId,
    title: 'Parabéns!',
    text: `Você ganhou ${numberOfDays} dia${
      numberOfDays > 1 ? 's' : ''
    } de Gold`,
    data: {},
  });
};
