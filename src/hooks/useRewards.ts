import { User } from 'types/user';
import { EnergyRewards, EnergyRewardKey } from 'types/energy';
import { useTranslation } from 'react-i18next';
import useModal from 'hooks/useModal';

export const energyRewards: EnergyRewards = {
  extraInterests: { value: 30, target: 8, field: 'interests' }, //initial 3 + 5 extra (revisar)
  extraImages: { value: 30, target: 4, field: 'images' }, //initial 1 + 3 extra
  completedBio: { value: 10, field: 'bio' }
};

const useRewards = () => {
  const { showModal } = useModal();
  const { t } = useTranslation();

  const checkRewards = (user: User) => {
    const { energyLevel } = user;
    const userRewards = user.rewards || {};
    let eneryEarned = 0;
    let rewardsEarned = {};
    const newProfile = user.profile;

    let allCompleted =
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
      newRewards.completedBio &&
      newRewards.extraImages &&
      newRewards.extraInterests;

    if (allCompleted && eneryEarned > 0) {
      showModal({
        show: true,
        title: t('profile.profileCompleteModal.title'),
        text: t('profile.profileCompleteModal.text'),
        variant: 'secondary',
        ctaPrimary: { label: t('ui.ok') }
      });
    }

    return {
      rewards: newRewards,
      energyLevel: energyLevel + eneryEarned
    };
  };

  return { checkRewards };
};

export default useRewards;
