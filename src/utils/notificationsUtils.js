import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import axios from 'axios';
import config from '../config';
import { useDispatch, useSelector, batch } from 'react-redux';
import { openNewMatchModal } from '../store/appStatusSlice';
import { loadMatches } from '@store/matchesSlice';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const getExpoPushToken = async () => {
  let token;
  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      Alert.alert('Failed to get push token for push notification!');
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  // if (Platform.OS === 'android') {
  //   Notifications.setNotificationChannelAsync('default', {
  //     name: 'default',
  //     importance: Notifications.AndroidImportance.MAX,
  //     vibrationPattern: [0, 250, 250, 250],
  //     lightColor: '#FF231F7C',
  //   });
  // }

  return token;
};

export const useNotificationsListeners = ({ navigation }) => {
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
            dispatch(loadMatches(appUser._id));
            dispatch(
              openNewMatchModal({
                userData: userData,
                matchId: conversationId,
              }),
            );
          });
        }
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(response => {
        const { conversationId, userData, type } =
          response.notification.request.content.data;

        if (type === 'message') {
          navigation.navigate('Chat', {
            userData: userData,
            matchId: conversationId,
          });
        } else if (type === 'match') {
          dispatch(
            openNewMatchModal({
              userData: userData,
              matchId: conversationId,
            }),
          );
        }
      });

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current,
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, [navigation, dispatch, appUser._id]);
};

export const sendPushNotification = async notification => {
  try {
    await axios.post(`${config.apiUrl}/push`, notification);
  } catch (err) {
    throw new Error(err);
  }
};
