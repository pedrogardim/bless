import React, { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Container } from "uikit";
import useSubscription from "hooks/useSubscription";
import { setUser } from "store/appUserSlice";
import { authRequest } from "utils/http";

export default function Index() {
  const [isStoreReady, setIsStoreReady] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector((state) => state.appUser);
  const { appStatus } = useSelector((state) => state.appStatus);
  const { purchaseLogin } = useSubscription();

  const isUserComplete = !!(
    appUser.profile &&
    appUser.profile.firstName &&
    appUser.profile.lastName &&
    appUser.profile.birthday &&
    appUser.profile.gender &&
    appUser.profile.faithDescription &&
    appUser.profile.church &&
    appUser.profile.images &&
    appUser.profile.images[0] &&
    !isNaN(appUser.filter.distance)
  );

  useEffect(() => {
    // Verificar que el store esté listo
    if (appUser !== undefined) {
      setIsStoreReady(true);
    }
  }, [appUser]);

  useEffect(() => {
    if (!isStoreReady) return;

    const checkUserStatus = async () => {
      const jwtToken = await AsyncStorage.getItem("jwtToken");
      if (jwtToken) {
        //TEST jwtToken (expired, etc)
        // try {
        //   await authRequest('test');
        // } catch (err) {
        //   if ((err as AxiosError).response?.status === 401) {
        //     console.log('>>>>Token expired');
        //     await AsyncStorage.removeItem('jwtToken');
        //     dispatch(setUser({ _id: null }));
        //     router.replace('/login');
        //   }
        // }
      }
      if (appUser?._id && !isUserComplete) {
        purchaseLogin();
        router.replace("/profiling");
      } else if (appUser?._id && !!jwtToken) {
        purchaseLogin();
        router.replace("/main/discover");
      } else if (!appStatus.onboardingCompleted) {
        //TODO
        //onboardingCompleted moved to here (see prev commit)
        //to avoid redirecting to onboarding if user exists
        //appStatus.onboardingCompleted is not setting to true
        router.replace("/onboarding");
      } else {
        router.replace("/login");
      }
    };
    checkUserStatus();
  }, [appUser._id, appStatus, isUserComplete, purchaseLogin, router, isStoreReady]);

  // No renderizar hasta que el store esté listo
  if (!isStoreReady) {
    return <Container />;
  }

  return <Container />;
}
