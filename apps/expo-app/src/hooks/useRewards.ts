import { User } from 'types/user';
import { EnergyRewardKey } from 'types/energy';
import { useTranslation } from 'react-i18next';
import useModal from 'hooks/useModal';
import { energyRewards } from '@bless/settings/energy';

const useRewards = () => {
  const { showModal } = useModal();
  const { t } = useTranslation();

  const checkRewards = (user: User) => {
    const userRewards = user.rewards || {};
    const rewardsEarned: Partial<Record<EnergyRewardKey, boolean>> = {};
    const newProfile = user.profile;

    let allCompleted =
      userRewards.maritalStatus &&
      userRewards.drinkingHabits &&
      userRewards.completedBio &&
      userRewards.extraImages &&
      userRewards.extraInterests;

    if (allCompleted) return;

    (Object.keys(energyRewards) as EnergyRewardKey[]).forEach(key => {
      if (userRewards[key]) return;

      const { target, field } = energyRewards[key];
      const fieldValue = newProfile[field];

      if ((!target && fieldValue) || (target && fieldValue?.length >= target)) {
        rewardsEarned[key] = true;
      }
    });

    const newRewards = { ...userRewards, ...rewardsEarned };

    allCompleted =
      newRewards.maritalStatus &&
      newRewards.drinkingHabits &&
      newRewards.completedBio &&
      newRewards.extraImages &&
      newRewards.extraInterests;

    if (allCompleted && Object.keys(rewardsEarned).length > 0) {
      showModal({
        show: true,
        title: t('profile.profileCompleteModal.title'),
        text: t('profile.profileCompleteModal.text'),
        ctaSecondary: { label: t('ui.ok') }
      });
    }
  };

  return { checkRewards };
};

export default useRewards;
