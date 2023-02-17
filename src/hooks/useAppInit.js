import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../store/appUserSlice';

import { getExpoPushToken } from '../utils/notificationsUtils';

import { getLocation, getDistanceFromLatLonInKm } from '../utils/locationUtils';

import useNotificationsListeners from './useNotificationListeners';

const useAppInit = ({ navigation }) => {
  const dispatch = useDispatch();
  const { appUser } = useSelector(state => state.appUser);
  const { location: currentLocation, expoPushTokens: currentPushTokens } =
    appUser;
  useNotificationsListeners({ navigation });

  const initApp = useCallback(async () => {
    if (!appUser?.id) {
      return;
    }

    const [location, token] = await Promise.all([
      getLocation(),
      getExpoPushToken(),
    ]);

    const needToUpdateLocation =
      location &&
      (!currentLocation ||
        getDistanceFromLatLonInKm(
          ...currentLocation.coordinates,
          ...location.coordinates,
        ) > 1);

    const needToAddToken =
      token && (!currentPushTokens || !currentPushTokens.includes(token));

    if (!needToUpdateLocation && !needToAddToken) {
      return;
    }

    const updatedUser = {
      ...appUser,
      ...(needToUpdateLocation && { location: location }),
      ...(needToAddToken && {
        expoPushTokens: currentPushTokens
          ? [...currentPushTokens, token]
          : [token],
      }),
    };

    dispatch(updateUser(appUser._id, updatedUser));
    return true;
  }, [appUser, currentLocation, currentPushTokens, dispatch]);

  useEffect(() => {
    initApp();
  }, [initApp]);
};

export default useAppInit;
