import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useAppUserSelector } from "hooks/useAppUser";

export const useSubscription = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useAppUserSelector();

  const showSubscriptionModal = () => {
    router.push({
      pathname: "/modal/paywall",
      params: {
        title: t("preferences.setFreeModal.title"),
        text: t("preferences.setFreeModal.text"),
      },
    });
  };

  const isUserGold = (showModal = true) => {
    const isPaidGold = appUser?.plan === "gold";
    const isTempGold = !!appUser?.gold_until && +new Date(appUser.gold_until) > +new Date();

    const isGold = isPaidGold || isTempGold;
    if (!isGold && showModal) {
      router.push({
        pathname: "/modal/paywall",
        params: {
          title: t("preferences.setFreeModal.title"),
          text: t("preferences.setFreeModal.text"),
        },
      });
    }
    return isGold;
  };

  return { isUserGold, showSubscriptionModal };
};
