import { User } from 'types/user';
import { EnergyRewards, EnergyRewardKey } from 'types/energy';
import { useTranslation } from 'react-i18next';
import useModal from 'hooks/useModal';

export const energyRewards: EnergyRewards = {
  extraInterests: { value: 30, target: 5, field: 'interests' }, // 5 ou mais
  extraImages: { value: 30, target: 3, field: 'images' }, //initial 3 ou mais
  completedBio: { value: 10, field: 'bio' },
  maritalStatus: { value: 10, field: 'maritalStatus' },
  drinkingHabits: { value: 10, field: 'drinkingHabits' }
};

const useRewards = () => {
  const { showModal } = useModal();
  const { t } = useTranslation();

  const checkRewards = (user: User) => {
    const { energyLevel } = user;
    const userRewards = user.rewards || {};
    let eneryEarned = 0;
    const rewardsEarned = {};
    const newProfile = user.profile;

    let allCompleted =
      userRewards.maritalStatus &&
      userRewards.drinkingHabits &&
      userRewards.completedBio &&
      userRewards.extraImages &&
      userRewards.extraInterests;

    if (allCompleted) return;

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

    const newRewards = { ...userRewards, ...rewardsEarned };

    allCompleted =
      userRewards.maritalStatus &&
      userRewards.drinkingHabits &&
      newRewards.completedBio &&
      newRewards.extraImages &&
      newRewards.extraInterests;

    if (allCompleted && eneryEarned > 0) {
      showModal({
        show: true,
        title: t('profile.profileCompleteModal.title'),
        text: t('profile.profileCompleteModal.text'),
        ctaSecondary: { label: t('ui.ok') }
      });
    }

    let newEnergyLevel = energyLevel + eneryEarned;
    if (newEnergyLevel > 100) {
      newEnergyLevel = 100;
    }

    return {
      rewards: newRewards,
      energyLevel: newEnergyLevel
    };
  };

  return { checkRewards };
};

export default useRewards;
