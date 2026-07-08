import { trpc } from 'modules/common/trpc';
import { getQueryKey } from '@trpc/react-query';
import { useQueryClient } from '@tanstack/react-query';

const userQueryKey = getQueryKey(trpc.user.getCurrent);

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  const updateUserMutation = trpc.user.update.useMutation({
    onSuccess: user => {
      queryClient.setQueryData(userQueryKey, user);
    }
  });

  return updateUserMutation;
};
