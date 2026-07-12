import React, { useEffect } from 'react';
import { AxiosError } from 'axios';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container } from 'uikit';
import useSubscription from 'hooks/useSubscription';
import { useCurrentUser } from 'modules/user/useCurrentUser';

export default function Index() {
    const dispatch = useDispatch();
    const router = useRouter();
    const appUser = useCurrentUser();
    const { appStatus } = useSelector(state => state.appStatus);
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
        (async () => {
            const jwtToken = await AsyncStorage.getItem('jwtToken');

            if (!jwtToken) {
                router.replace('/login');
                return;
            }

            if (jwtToken) {
                // TODO: Check JWT token
            }
            if (jwtToken && appUser?._id && !isUserComplete) {
                purchaseLogin();
                router.replace('/profiling');
            } else if (appUser?._id && !!jwtToken) {
                purchaseLogin();
                router.replace('/main/discover');
            } else if (!appStatus.onboardingCompleted) {
                //TODO
                //onboardingCompleted moved to here (see prev commit)
                //to avoid redirecting to onboarding if user exists
                //appStatus.onboardingCompleted is not setting to true
                router.replace('/onboarding');
            }
        })();
    }, [appUser._id, appStatus, isUserComplete, purchaseLogin, router]);

    return <Container />;
}
