import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { useSelector } from 'react-redux';
import { useRouter, usePathname, useRootNavigation } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { getQueryKey } from '@trpc/react-query';
import { trpc } from 'modules/common/trpc';
import { useCurrentUser } from 'modules/user/useCurrentUser';

const recommendationsQueryKey = getQueryKey(trpc.recommendations.getForUser);

const useNotificationsListeners = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const appUser = useCurrentUser();
  const notificationListener = useRef();
  const responseListener = useRef();
  const navigation = useRootNavigation();
  const pathname = usePathname();

  const routes = navigation.getState().routes;
  const navParams = routes[routes.length - 1].params;

  useEffect(() => {
    notificationListener.current =
      Notifications.addNotificationReceivedListener(notification => {
        const { conversationId, userData, type } =
          notification.request?.content?.data || {};

        if (type === 'match') {
          router.replace({
            pathname: '/modal/match',
            params: { userProfileId: userData._id, matchId: conversationId }
          });
          queryClient.setQueriesData(
            { queryKey: recommendationsQueryKey },
            oldData => oldData?.filter(item => item._id !== userData._id)
          );
        }
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(response => {
        const { conversationId, userData, type } =
          response.notification.request.content.data;

        switch (type) {
          case 'message':
            router.push({
              pathname: '/chat',
              params: {
                matchId: conversationId,
                userId: userData._id
              }
            });
            break;
          case 'match':
            router.push({
              pathname: '/modal/match',
              params: { userProfileId: userData._id, matchId: conversationId }
            });
            break;
          case 'likeReceived':
            router.push('/main/connections/likesReceived');
            break;
          case 'dailyClaim':
            router.push('/modal/myenergy');
            break;
        }
      });

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, [queryClient, router, appUser._id]);

  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async notification => {
        const { conversationId } = notification.request?.content?.data || {};
        const isChatOpened =
          conversationId === navParams.matchId && pathname === '/chat';
        if (isChatOpened) {
          console.log('>>>NOTIFICATION PREVENTED');
          return {
            shouldShowAlert: false,
            shouldPlaySound: false,
            shouldSetBadge: false
          };
        }
        return {
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true
        };
      },
      handleError: (notificationId, error) => {
        console.log('>>handleError', notificationId, error);
      }
    });
  }, [navParams, pathname]);
};

export default useNotificationsListeners;
