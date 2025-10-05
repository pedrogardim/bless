import React, { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "expo-router";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Container } from "uikit";
import useSubscription from "hooks/useSubscription";
import { useAppUserSelector } from "hooks/useAppUser";
import { authRequest } from "utils/http";

export default function Index() {
  const [isStoreReady, setIsStoreReady] = useState(false);
  const router = useRouter();
  const { appUser, isLoading } = useAppUserSelector();
  const { appStatus } = useSelector((state: any) => state.appStatus);
  const { purchaseLogin } = useSubscription();

  const isUserComplete = !!(
    appUser &&
    appUser.first_name &&
    appUser.last_name &&
    appUser.birthday &&
    appUser.gender &&
    appUser.faith_description &&
    appUser.church &&
    appUser.images &&
    appUser.images[0] &&
    !isNaN(appUser.filter_distance || 0)
  );

  const isBasicOnboardingComplete = !!(appUser && appUser.birthday && appUser.gender);

  useEffect(() => {
    // Verificar que el store esté listo
    // El store está listo cuando appUser no es undefined (puede ser null si no hay usuario)
    if (appUser !== undefined) {
      setIsStoreReady(true);
    }
  }, [appUser]);

  // Timeout de seguridad para evitar pantalla blanca indefinida
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isStoreReady && !isLoading) {
        console.warn("Auth store timeout - forcing ready state");
        setIsStoreReady(true);
      }
    }, 5000); // 5 segundos timeout

    return () => clearTimeout(timeout);
  }, [isStoreReady, isLoading]);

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
      if (appUser?.id && !isBasicOnboardingComplete) {
        purchaseLogin();
        router.replace("/profiling");
      } else if (appUser?.id && !!jwtToken) {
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
  }, [appUser?.id, appStatus, isBasicOnboardingComplete, purchaseLogin, router, isStoreReady]);

  // No renderizar hasta que el store esté listo
  if (!isStoreReady) {
    return <Container />;
  }

  return <Container />;
}
