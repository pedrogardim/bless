import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { useCurrentUser } from 'modules/user/useCurrentUser';
import { getExpoPushToken } from 'utils/notificationsUtils';
import { trpc } from 'modules/common/trpc';
import { getQueryKey } from '@trpc/react-query';
import { useQueryClient } from '@tanstack/react-query';

const userQueryKey = getQueryKey(trpc.user.getCurrent);

export const useLogout = () => {
  const appUser = useCurrentUser();
  const queryClient = useQueryClient();

  const updateUserMutation = trpc.user.update.useMutation();

  const logoutUser = async () => {
    const token = await getExpoPushToken();
    await updateUserMutation.mutateAsync({
      id: appUser._id,
      data: {
        ...appUser,
        expoPushTokens: appUser.expoPushTokens.filter(e => e !== token)
      }
    });
    await AsyncStorage.removeItem('jwtToken');
    await Notifications.cancelAllScheduledNotificationsAsync();
    queryClient.removeQueries({ queryKey: userQueryKey });
  };

  return logoutUser;
};
