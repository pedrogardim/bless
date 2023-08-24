import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { t } from 'i18next';
import { authRequest } from './http';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false
  })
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
      // Alert.alert('Por favor ative as Notificações');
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

export const sendPushNotification = async notification => {
  try {
    await authRequest('push', notification, 'POST');
  } catch (err) {
    throw new Error(err);
  }
};

export const scheduleDailyClaimNotifications = async scheduleDateTimestamp => {
  const { status } = await Notifications.requestPermissionsAsync();

  if (status !== 'granted') {
    console.log('Permission to access location was denied');
    return;
  }

  await Notifications.cancelAllScheduledNotificationsAsync();

  ['dailyClaim', '2dayRemember', '3dayRemember'].forEach(
    async (notification, index) => {
      const trigger = {
        date: new Date(
          scheduleDateTimestamp +
            index * (24 + (Math.random() * 6 - 3)) * 60 * 60 * 1000
        )
      };

      await Notifications.scheduleNotificationAsync({
        content: {
          title: t(`energy.notifications.${notification}.title`),
          body: t(`energy.notifications.${notification}.body`),
          data: {
            type: notification
          }
        },
        trigger
      });

      console.log(
        `New ${notification} notification scheduled!!! On: ${trigger.date.toLocaleString()}`
      );
    }
  );
};
