import { trpc } from 'modules/common/trpc';
import { getQueryKey } from '@trpc/react-query';
import { useQueryClient } from '@tanstack/react-query';

const userQueryKey = getQueryKey(trpc.user.getCurrent);

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  const updateUserMutation = trpc.user.update.useMutation({
    onSuccess: user => {
      //   if (user && '_id' in user) {
      //     queryClient.setQueryData(userQueryKey, user);
      //   } else {
      queryClient.invalidateQueries({ queryKey: userQueryKey });
      //   }
    }
  });

  return updateUserMutation;
};
