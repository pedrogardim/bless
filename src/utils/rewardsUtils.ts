import { User } from 'types/user';
import { EnergyRewards, EnergyRewardKey } from 'types/energy';

export const energyRewards: EnergyRewards = {
  extraInterests: { value: 30, target: 8, field: 'interests' }, //initial 3 + 5 extra (revisar)
  extraImages: { value: 30, target: 4, field: 'images' }, //initial 1 + 3 extra
  completedBio: { value: 10, field: 'bio' }
};

const checkRewards = (user: User) => {
  const { energyLevel } = user;
  const userRewards = user.rewards || {};

  let eneryEarned = 0;
  let rewardsEarned = {};
  const newProfile = user.profile;

  Object.keys(energyRewards).forEach((key: EnergyRewardKey) => {
    //ignore the rewards that are already given
    if (userRewards[key]) return;

    const { value, target, field } = energyRewards[key];

    if (
      (!target && newProfile[field]) ||
      (target && newProfile[field].length >= target)
    ) {
      rewardsEarned[key] = true;
      eneryEarned += value;
    }
  });

  return {
    rewards: { ...userRewards, ...rewardsEarned },
    energyLevel: energyLevel + eneryEarned
  };
};

export default checkRewards;
