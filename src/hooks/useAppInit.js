import { useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { clearAppStatus } from "store/appStatusSlice";
import { deepEqual } from "utils/deepEqual";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { authRequest } from "utils/http";
import { getExpoPushToken } from "utils/notificationsUtils";
import { getLocation, getDistanceFromLatLonInKm } from "utils/locationUtils";
import { updateUserId } from "utils/analyticsUtils";
import { useAppUser } from "./useAppUser";

import useNotificationsListeners from "./useNotificationListeners";
import useBadgeCounter from "./useBadgeCounter";

const useAppInit = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const router = useRouter();
  const { appUser, updateUser, setUser } = useAppUser();
  const { location: currentLocation, expo_push_tokens: currentPushTokens } = appUser || {};
  useNotificationsListeners();
  useBadgeCounter();

  useEffect(() => {
    if (appUser?.id) {
      updateUserId(appUser.id);
    }
  }, [appUser?.id]);

  const initApp = useCallback(async () => {
    if (!appUser?.id) return;

    const [location, token, { data: dbUser }] = await Promise.all([
      getLocation(),
      getExpoPushToken(),
      authRequest(`users/${appUser.id}`),
    ]);

    if (dbUser === null) {
      setUser({});
      await AsyncStorage.removeItem("jwtToken");
      dispatch(clearAppStatus());
      router.replace("/login");
      Alert.alert(t("profile.deletedAccountModal.title"), undefined, [
        {
          text: t("profile.deletedAccountModal.ctaLabel"),
        },
        {
          text: t("ui.cancel"),
        },
      ]);
      return;
    }

    const hasUserChanged = !deepEqual(dbUser, appUser, ["lastActivityAt"]);

    const needToUpdateLocation =
      location &&
      (!currentLocation ||
        getDistanceFromLatLonInKm(...currentLocation.coordinates, ...location.coordinates) > 1);

    const needToAddToken = token && (!currentPushTokens || !currentPushTokens.includes(token));

    if (!needToUpdateLocation && !needToAddToken && !hasUserChanged) {
      return;
    }

    const updatedUser = {
      ...dbUser,
      ...(needToUpdateLocation && { location: location }),
      ...(needToAddToken && {
        expo_push_tokens: currentPushTokens ? [...currentPushTokens, token] : [token],
      }),
    };

    updateUser(updatedUser);
    return true;
    //TODO: revisar dependecias
  }, [appUser, updateUser, setUser, dispatch, router, t]);

  useEffect(() => {
    initApp();
  }, [initApp]);

  return null;
};

export default useAppInit;
