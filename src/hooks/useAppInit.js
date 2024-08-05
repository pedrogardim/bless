import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { updateUser, setUser } from 'store/appUserSlice';
import { clearAppStatus } from 'store/appStatusSlice';
import { deepEqual } from 'utils/deepEqual';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { authRequest } from 'utils/http';
import { getExpoPushToken } from 'utils/notificationsUtils';
import { getLocation, getDistanceFromLatLonInKm } from 'utils/locationUtils';
import { updateUserId } from 'utils/analyticsUtils';

import useNotificationsListeners from './useNotificationListeners';
import useBadgeCounter from './useBadgeCounter';

const useAppInit = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { location: currentLocation, expoPushTokens: currentPushTokens } =
    appUser;
  useNotificationsListeners();
  useBadgeCounter();

  useEffect(() => {
    updateUserId(appUser._id);
  }, [appUser._id]);

  const initApp = useCallback(async () => {
    const [location, token, { data: dbUser }] = await Promise.all([
      getLocation(),
      getExpoPushToken(),
      authRequest(`users/${appUser._id}`)
    ]);

    if (dbUser === null) {
      dispatch(setUser({}));
      await AsyncStorage.removeItem('jwtToken');
      dispatch(clearAppStatus());
      router.replace('/login');
      Alert.alert(t('profile.deletedAccountModal.title'), undefined, [
        {
          text: t('profile.deletedAccountModal.ctaLabel')
        },
        {
          text: t('ui.cancel')
        }
      ]);
      return;
    }

    const hasUserChanged = !deepEqual(dbUser, appUser, ['lastActivityAt']);

    const needToUpdateLocation =
      location &&
      (!currentLocation ||
        getDistanceFromLatLonInKm(
          ...currentLocation.coordinates,
          ...location.coordinates
        ) > 1);

    const needToAddToken =
      token && (!currentPushTokens || !currentPushTokens.includes(token));

    if (!needToUpdateLocation && !needToAddToken && !hasUserChanged) {
      return;
    }

    const updatedUser = {
      ...dbUser,
      ...(needToUpdateLocation && { location: location }),
      ...(needToAddToken && {
        expoPushTokens: currentPushTokens
          ? [...currentPushTokens, token]
          : [token]
      })
    };

    dispatch(updateUser(appUser._id, updatedUser));
    return true;
    //TODO: revisar dependecias
  }, [dispatch]);

  useEffect(() => {
    initApp();
  }, [initApp]);
};

export default useAppInit;
