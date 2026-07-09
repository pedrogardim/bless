import { useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useUpdateUser } from 'modules/user/useUpdateUser';
import { clearAppStatus } from 'store/appStatusSlice';
import { deepEqual } from 'utils/deepEqual';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';

import { getExpoPushToken } from 'utils/notificationsUtils';
import { getLocation, getDistanceFromLatLonInKm } from 'utils/locationUtils';
import { updateUserId } from 'utils/analyticsUtils';

import useNotificationsListeners from './useNotificationListeners';
import useBadgeCounter from './useBadgeCounter';
import { trpc } from 'modules/common/trpc';
import { useCurrentUser } from 'modules/user/useCurrentUser';

const useAppInit = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const router = useRouter();
  const appUser = useCurrentUser();
  const { mutateAsync: updateUser } = useUpdateUser();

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
      trpc.user.getById.query({ id: appUser._id })
    ]);

    if (dbUser === null) {
      // TODO: dispatch(setUser({}));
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

    updateUser({ id: appUser._id, data: updatedUser });
    return true;
    //TODO: revisar dependecias
  }, [dispatch]);

  useEffect(() => {
    initApp();
  }, [initApp]);
};

export default useAppInit;
