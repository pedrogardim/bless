import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

export const useSubscription = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useSelector((state: any) => state.appUser);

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
