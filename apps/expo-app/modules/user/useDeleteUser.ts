import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQueryClient } from '@tanstack/react-query';
import { getQueryKey } from '@trpc/react-query';
import * as Notifications from 'expo-notifications';
import { trpc } from 'modules/common/trpc';

const userQueryKey = getQueryKey(trpc.user.getCurrent);

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const deleteUserMutation = trpc.user.delete.useMutation();

  const deleteUser = async () => {
    await deleteUserMutation.mutateAsync();
    await AsyncStorage.removeItem('jwtToken');
    await Notifications.cancelAllScheduledNotificationsAsync();
    queryClient.removeQueries({ queryKey: userQueryKey });
  };

  return deleteUser;
};
