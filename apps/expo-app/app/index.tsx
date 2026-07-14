import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container } from 'uikit';
import useSubscription from 'hooks/useSubscription';
import { trpc } from 'modules/common/trpc';
import { User } from '@bless/types/user/type';


export const isUserComplete = (user?: User | null) =>
    !!(
        user?.profile &&
        user?.profile.firstName &&
        user?.profile.lastName &&
        user?.profile.birthday &&
        user?.profile.gender &&
        user?.profile.faithDescription &&
        user?.profile.church &&
        user?.profile.images &&
        user?.profile.images[0] &&
        user?.filter &&
        !isNaN(user.filter.distance)
    );


export default function Index() {
    const router = useRouter();
    const { data: user, isLoading, status } = trpc.user.getCurrent.useQuery();
    const { appStatus } = useSelector(state => state.appStatus);
    const { purchaseLogin } = useSubscription();

    useEffect(() => {
        if (!appStatus.onboardingCompleted) {
            router.replace('/onboarding');
            return;
        }

        (async () => {
            const jwtToken = await AsyncStorage.getItem('jwtToken');

            if (!jwtToken) {
                router.replace('/login');
                return;
            }

            if (isLoading) {
                return;
            }

            if (status === 'success' && user === null) {
                router.replace('/login');
                return;
            }

            purchaseLogin();
            router.replace(isUserComplete(user) ? '/main/discover' : '/profiling');
        })();
    }, [user?._id, isLoading, status, appStatus.onboardingCompleted, router, purchaseLogin]);

    return <Container />;
}
