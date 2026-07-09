import { useRouter } from 'expo-router';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { useTranslation } from 'react-i18next';

export const useSubscription = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const appUser = useCurrentUser();

  const showSubscriptionModal = () => {
    router.push({
      pathname: '/modal/paywall',
      params: {
        title: t('preferences.setFreeModal.title'),
        text: t('preferences.setFreeModal.text')
      }
    });
  };

  const isUserGold = (showModal = true) => {
    const isPaidGold = appUser.plan === 'gold';
    const isTempGold =
      !!appUser.goldUntil && +new Date(appUser.goldUntil) > +new Date();

    const isGold = isPaidGold || isTempGold;
    if (!isGold && showModal) {
      router.push({
        pathname: '/modal/paywall',
        params: {
          title: t('preferences.setFreeModal.title'),
          text: t('preferences.setFreeModal.text')
        }
      });
    }
    return isGold;
  };

  return { isUserGold, showSubscriptionModal };
};
