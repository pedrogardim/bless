import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { useDispatch, useSelector, batch } from 'react-redux';
import { openNewMatchModal } from 'store/appStatusSlice';
import { loadMatches } from 'store/matchesSlice';

const useNotificationsListeners = () => {
  const dispatch = useDispatch();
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
            //TODO: com novo useQuery para carregar matches, verificar se é necessario
            //manter este loader aqui
            dispatch(loadMatches(appUser._id));
            dispatch(
              openNewMatchModal({
                userData: userData,
                matchId: conversationId
              })
            );
          });
        }
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(response => {
        const { conversationId, userData, type } =
          response.notification.request.content.data;

        switch (type) {
          case 'message':
            //TODO: implement correct nativation with useRouter
            // navigation.navigate('Chat', {
            //   userData: userData,
            //   matchId: conversationId
            // });
            break;
          case 'match':
            dispatch(
              openNewMatchModal({
                userData: userData,
                matchId: conversationId
              })
            );
            break;
          case 'likeReceived':
            //TODO: implement correct nativation with useRouter
            // navigation.navigate('ReceivedLikes', {
            //   userData: userData,
            //   matchId: null
            // });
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
};

export default useNotificationsListeners;
