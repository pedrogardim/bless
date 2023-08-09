import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { useDispatch, useSelector, batch } from 'react-redux';
import { useRouter } from 'expo-router';

const useNotificationsListeners = ({ navigation }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { appUser } = useSelector(state => state.appUser);
  const notificationListener = useRef();
  const responseListener = useRef();
  useEffect(() => {
    notificationListener.current =
      Notifications.addNotificationReceivedListener(notification => {
        const { conversationId, userData, type } =
          notification.request.content.data;

        if (type === 'match') {
          batch(() => {
            router.push({
              pathname: '/modal/match',
              params: { userProfileId: userData._id, matchId: conversationId }
            });
          });
        }
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(response => {
        const { conversationId, userData, type } =
          response.notification.request.content.data;

        switch (type) {
          case 'message':
            navigation.navigate('Chat', {
              userData: userData,
              matchId: conversationId
            });
            break;
          case 'match':
            router.push({
              pathname: '/modal/match',
              params: { userProfileId: userData._id, matchId: conversationId }
            });
            break;
          case 'likeReceived':
            navigation.navigate('ReceivedLikes', {
              userData: userData,
              matchId: null
            });
            break;
        }
      });

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, [navigation, dispatch, appUser._id]);
};

export default useNotificationsListeners;
