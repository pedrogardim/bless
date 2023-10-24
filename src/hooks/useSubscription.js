import { useState } from 'react';
import { Platform, Alert } from 'react-native';
import Purchases from 'react-native-purchases';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from 'store/appUserSlice';

import Constants from 'expo-constants';

const { iosRevCatKey, androidRevCatKey } =
  Constants.expoConfig.extra.revenuecatCredentials;

const useSubscription = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const checkUpdateUserPlan = async customerInfo => {
    let planChanged = false;
    const userData = { ...appUser };

    const today = new Date();

    const isGold24hPurchaseActive =
      customerInfo.entitlements.active['Gold24h']?.latestPurchaseDateMillis >
      today - 24 * 60 * 60 * 1000;

    if (isGold24hPurchaseActive) {
      const goldUntil = new Date(
        parseInt(
          customerInfo.entitlements.active['Gold24h']?.latestPurchaseDateMillis
        ) +
          24 * 60 * 60 * 1000
      );

      if (goldUntil > new Date(userData.goldUntil)) {
        userData.goldUntil = goldUntil.toISOString();
        planChanged = true;
      }
    }

    if (customerInfo.entitlements.active['Gold']) {
      userData.planExpirationDate =
        customerInfo.entitlements.active['Gold'].expirationDate;
      userData.plan = 'gold';
      planChanged = true;
    } else {
      if (userData.plan === 'gold') {
        // plan expired
        userData.plan = 'free';
        planChanged = true;
      }
    }

    if (planChanged) {
      await dispatch(updateUser(userData._id, userData));
    }
  };

  const showErrorMessage = () => {
    Alert.alert(t('subscription.generalError'));
  };

  const purchaseLogin = async () => {
    setIsLoading(true);
    try {
      Purchases.setLogLevel('debug');

      if (Platform.OS === 'android') {
        await Purchases.configure({
          apiKey: androidRevCatKey,
          appUserID: appUser._id
        });
      } else {
        await Purchases.configure({
          apiKey: iosRevCatKey,
          appUserID: appUser._id
        });
      }

      const customerInfo = await Purchases.getCustomerInfo();
      await checkUpdateUserPlan(customerInfo);
      setIsLoading(false);
    } catch (error) {
      showErrorMessage();
      setIsLoading(false);
      console.log(error);
    }
  };

  const fetchOfferings = async () => {
    setIsLoading(true);
    try {
      const offerings = await Purchases.getOfferings();
      setIsLoading(false);
      return offerings.current;
    } catch (error) {
      showErrorMessage();
      console.log(error);
      setIsLoading(false);
    }
  };

  const buyPackage = async pack => {
    setIsLoading(true);

    try {
      const { customerInfo } = await Purchases.purchasePackage(pack);
      await Purchases.setAttributes({
        $displayName: appUser.name,
        $email: appUser.email,
        $campaign: appUser.affiliateId || null
      });
      await checkUpdateUserPlan(customerInfo);
      setIsLoading(false);
      return;
    } catch (error) {
      if (error.message.includes('Purchase was cancelled')) {
        console.log('Compra cancelada');
      } else {
        showErrorMessage();
        console.log(error);
      }
      setIsLoading(false);
    }
  };

  return {
    purchaseLogin,
    fetchOfferings,
    buyPackage,
    isLoading,
    setIsLoading
  };
};

export default useSubscription;
