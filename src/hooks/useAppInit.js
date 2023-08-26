import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from 'store/appUserSlice';
import { deepEqual } from 'utils/deepEqual';

import { authRequest } from 'utils/http';
import { getExpoPushToken } from 'utils/notificationsUtils';
import { getLocation, getDistanceFromLatLonInKm } from 'utils/locationUtils';

import * as Analytics from 'expo-firebase-analytics';

import useNotificationsListeners from './useNotificationListeners';

const useAppInit = () => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { location: currentLocation, expoPushTokens: currentPushTokens } =
    appUser;
  useNotificationsListeners();

  useEffect(() => {
    if (appUser._id) {
      Analytics.setUserId(appUser._id);
    }
  }, [appUser._id]);

  const initApp = useCallback(async () => {
    const [location, token, { data: dbUser }] = await Promise.all([
      getLocation(),
      getExpoPushToken(),
      authRequest(`users/${appUser._id}`)
    ]);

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
