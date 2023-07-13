import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import useSubscription from '../src/hooks/useSubscription';
import { Container, Spinner } from 'uikit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const { appStatus } = useSelector(state => state.appStatus);
  const { isLoading, setIsLoading, purchaseLogin } = useSubscription();

  const isUserComplete = !!(
    appUser.name &&
    appUser.profile.birthday &&
    appUser.profile.gender &&
    appUser.profile.images &&
    appUser.profile.images[0] &&
    !isNaN(appUser.preferences.distance)
  );

  useEffect(() => {
    setTimeout(() => {
      router.replace('/main/discover');
      return;

      const checkUserStatus = async () => {
        const jwtToken = await AsyncStorage.getItem('jwtToken');
        // console.log('>>> Index | jwtToken', jwtToken);
        // console.log('>>> Index | appStatus', appStatus);
        // console.log('>>> Index | appUser', appUser);
        // console.log('>>> Index | isUserComplete', isUserComplete);

        if (!appStatus.onboardingCompleted) {
          router.replace('/onboarding');
        } else if (appUser?._id && !isUserComplete) {
          // TODO: fix purchaseLogin loading
          // purchaseLogin();
          router.replace('/profiling');
        } else if (appUser?._id && !!jwtToken) {
          console.log('>>> redirect discover');
          // TODO: fix purchaseLogin loading
          // purchaseLogin();
          router.replace('/main/discover');
        } else {
          router.replace('/login');
        }
      };
      checkUserStatus();
    }, 200);
  }, [appUser._id, appStatus, isUserComplete, purchaseLogin, router]);

  return <Container />;
}
