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
  const { affiliateId } = useSelector(state => state.appStatus.appStatus);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const checkUpdateUserPlan = async customerInfo => {
    const targetPlan = customerInfo.entitlements.active.gold ? 'gold' : 'free';

    // console.log('>>> Subscription | targetPlan ', targetPlan);
    // console.log('>>> Subscription | appUser.plan ', appUser.plan);

    if (appUser.plan !== targetPlan) {
      const userData = { ...appUser };
      userData.plan = targetPlan;
      userData.planExpirationDate =
        customerInfo.entitlements.active.gold?.expirationDate;
      // console.log('>>> Subscription | Updating appUser.plan ', targetPlan);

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
      // console.log(customerInfo);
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
      console.log(JSON.stringify(offerings.current, null, 4));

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
      showErrorMessage();
      console.log(error);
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
