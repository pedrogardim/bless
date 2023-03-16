import { useState } from 'react';
import { Platform } from 'react-native';

import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '@store/appUserSlice';

import Constants from 'expo-constants';
import Purchases from 'react-native-purchases';

const { iosRevCatKey, androidRevCatKey } =
  Constants.expoConfig.extra.revenuecatCredentials;

const useSubscription = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { appUser } = useSelector(state => state.appUser);
  const dispatch = useDispatch();

  const purchaseLogin = async userId => {
    setIsLoading(true);
    try {
      Purchases.setDebugLogsEnabled(true);

      if (Platform.OS === 'android') {
        await Purchases.configure({
          apiKey: androidRevCatKey,
          appUserID: appUser._id,
        });
      } else {
        await Purchases.configure({
          apiKey: iosRevCatKey,
          appUserID: appUser._id,
        });
      }

      const customerInfo = await Purchases.getCustomerInfo();

      const targetPlan = !!customerInfo.entitlements.active.gold
        ? 'gold'
        : 'free';

      if (appUser.plan !== targetPlan) {
        const userData = { ...appUser };
        userData.plan = targetPlan;
        userData.planExpirationDate =
          customerInfo.entitlements.active.gold?.expirationDate;

        console.log(
          '>>>> Paywall - Updating user plan',
          userData.name,
          targetPlan,
        );

        await dispatch(updateUser(userData._id, userData));
        setIsLoading(false);
      }
    } catch (error) {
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
      console.log(error);
      setIsLoading(false);
    }
  };

  const buyPackage = async pack => {
    setIsLoading(true);

    try {
      const { customerInfo } = await Purchases.purchasePackage(pack);
      const targetPlan = !!customerInfo.entitlements.active.gold
        ? 'gold'
        : 'free';

      if (appUser.plan !== targetPlan) {
        const userData = { ...appUser };
        userData.plan = targetPlan;
        userData.planExpirationDate =
          customerInfo.entitlements.active.gold?.expirationDate;

        await dispatch(updateUser(userData._id, userData));
        setIsLoading(false);
        return;
      }
    } catch (e) {
      setIsLoading(false);

      if (!e.userCancelled) {
        console.log(e);
      }
    }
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
