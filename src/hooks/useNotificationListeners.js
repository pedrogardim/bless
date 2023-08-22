import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'expo-router';

const useNotificationsListeners = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    notificationListener.current =
      Notifications.addNotificationReceivedListener(notification => {
        const { conversationId, userData, type } =
          notification.request?.content?.data || {};

        if (type === 'match') {
          router.push({
            pathname: '/modal/match',
            params: { userProfileId: userData._id, matchId: conversationId }
          });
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
  }, [dispatch, appUser._id]);

  // Tentativa de evitar notificação ao ter a energia maior de 50
  // Só functiona com o app aberto
  // useEffect(() => {
  //   Notifications.setNotificationHandler({
  //     handleNotification: async notification => {
  //       console.log(notification.request?.content);
  //       console.log('energyLevel', energyLevel);
  //       if (
  //         notification.request?.content?.data?.type === 'dailyClaim' &&
  //         energyLevel >= 50
  //       ) {
  //         return {
  //           shouldShowAlert: false,
  //           shouldPlaySound: false,
  //           shouldSetBadge: false
  //         };
  //       } else {
  //         return {
  //           shouldShowAlert: true,
  //           shouldPlaySound: true,
  //           shouldSetBadge: false
  //         };
  //       }
  //     }
  //   });
  // }, [energyLevel]);
};

export default useNotificationsListeners;
