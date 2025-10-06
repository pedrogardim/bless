import { useState } from "react";
import { Platform, Alert } from "react-native";
import Purchases from "react-native-purchases";
import { useTranslation } from "react-i18next";
import { useCurrentUserProfile } from "./useAuth";

import Constants from "expo-constants";

const { iosRevCatKey, androidRevCatKey } = Constants.expoConfig.extra.revenuecatCredentials;

const useSubscription = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { userProfile: appUser, updateProfile: updateUser } = useCurrentUserProfile();
  const { t } = useTranslation();

  const checkUpdateUserPlan = async (customerInfo) => {
    let planChanged = false;
    const userData = { ...appUser };

    const today = new Date();

    const isGold24hPurchaseActive =
      customerInfo.entitlements.active["Gold24h"]?.latestPurchaseDateMillis >
      today - 24 * 60 * 60 * 1000;

    if (isGold24hPurchaseActive) {
      const goldUntil = new Date(
        parseInt(customerInfo.entitlements.active["Gold24h"]?.latestPurchaseDateMillis) +
          24 * 60 * 60 * 1000
      );

      if (!userData.goldUntil || goldUntil > new Date(userData.goldUntil)) {
        userData.goldUntil = goldUntil.toISOString();
        planChanged = true;
      }
    }

    if (customerInfo.entitlements.active["Gold"]) {
      userData.planExpirationDate = customerInfo.entitlements.active["Gold"].expirationDate;
      userData.plan = "gold";
      planChanged = true;
    } else {
      if (userData.plan === "gold") {
        // plan expired
        userData.plan = "free";
        planChanged = true;
      }
    }

    if (planChanged) {
      await updateUser(userData);
    }
  };

  const showErrorMessage = () => {
    Alert.alert(t("subscription.generalError"));
  };

  const purchaseLogin = async () => {
    setIsLoading(true);
    try {
      // Verificar si las API keys están configuradas
      if (!androidRevCatKey || !iosRevCatKey) {
        console.warn("RevenueCat API keys not configured, skipping purchase login");
        setIsLoading(false);
        return;
      }

      Purchases.setLogLevel("debug");

      if (Platform.OS === "android") {
        await Purchases.configure({
          apiKey: androidRevCatKey,
          appUserID: appUser.id,
        });
      } else {
        await Purchases.configure({
          apiKey: iosRevCatKey,
          appUserID: appUser.id,
        });
      }

      const customerInfo = await Purchases.getCustomerInfo();

      await checkUpdateUserPlan(customerInfo);
      setIsLoading(false);
    } catch (error) {
      showErrorMessage();
      setIsLoading(false);
      console.log("Error on Purchase Login", error);
    }
  };

  const fetchOfferings = async () => {
    setIsLoading(true);
    try {
      // Verificar si las API keys están configuradas
      if (!androidRevCatKey || !iosRevCatKey) {
        console.warn("RevenueCat API keys not configured, skipping fetch offerings");
        setIsLoading(false);
        return null;
      }

      const offerings = await Purchases.getOfferings();
      setIsLoading(false);
      return offerings.current;
    } catch (error) {
      showErrorMessage();
      console.log(error);
      setIsLoading(false);
    }
  };

  const buyPackage = async (pack) => {
    setIsLoading(true);

    // Verificar si las API keys están configuradas
    if (!androidRevCatKey || !iosRevCatKey) {
      console.warn("RevenueCat API keys not configured, skipping purchase");
      setIsLoading(false);
      return;
    }

    const { customerInfo } = await Purchases.purchasePackage(pack);
    await Purchases.setAttributes({
      $displayName: `${appUser.first_name} ${appUser.last_name}`,
      $email: appUser.email,
      $campaign: null,
    });
    await checkUpdateUserPlan(customerInfo);
    setIsLoading(false);
    return;
  };

  return {
    purchaseLogin,
    fetchOfferings,
    buyPackage,
    isLoading,
    setIsLoading,
  };
};

export default useSubscription;
