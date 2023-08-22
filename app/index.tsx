import React, { useEffect } from 'react';
import { AxiosError } from 'axios';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container } from 'uikit';
import useSubscription from 'hooks/useSubscription';
import { setUser } from 'store/appUserSlice';
import { authRequest } from 'utils/http';

export default function Index() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const { isLoading, setIsLoading, purchaseLogin } = useSubscription();

  const isUserComplete = !!(
    appUser.profile &&
    appUser.profile.firstName &&
    appUser.profile.lastName &&
    appUser.profile.birthday &&
    appUser.profile.gender &&
    appUser.profile.images &&
    appUser.profile.images[0] &&
    !isNaN(appUser.filter.distance)
  );

  useEffect(() => {
    // setTimeout(() => {
    // router.replace('/main/discover');
    const checkUserStatus = async () => {
      const jwtToken = await AsyncStorage.getItem('jwtToken');
      // console.log('>>> Index | jwtToken', jwtToken);
      // console.log('>>> Index | appStatus', appStatus);
      // console.log('>>> Index | appUser', appUser);
      // console.log('>>> Index | isUserComplete', isUserComplete);
      if (jwtToken) {
        //TEST jwtToken (expired, etc)
        try {
          await authRequest('test');
        } catch (err) {
          if ((err as AxiosError).response?.status === 401) {
            console.log('>>>>Token expired');
            await AsyncStorage.removeItem('jwtToken');
            dispatch(setUser({ _id: null }));
            router.replace('/login');
          }
        }
      }
      if (appUser?._id && !isUserComplete) {
        // TODO: fix purchaseLogin loading
        // purchaseLogin();
        router.replace('/profiling');
      } else if (appUser?._id && !!jwtToken) {
        // console.log('>>> redirect discover');
        // TODO: fix purchaseLogin loading
        // purchaseLogin();
        router.replace('/main/discover');
      } else if (!appStatus.onboardingCompleted) {
        //TODO
        //onboardingCompleted moved to here (see prev commit)
        //to avoid redirecting to onboarding if user exists
        //appStatus.onboardingCompleted is not setting to true
        router.replace('/onboarding');
      } else {
        router.replace('/login');
      }
    };
    checkUserStatus();
    // }, 200);
  }, [appUser._id, appStatus, isUserComplete, purchaseLogin, router]);

  return <Container />;
}
