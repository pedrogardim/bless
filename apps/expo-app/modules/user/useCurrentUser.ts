import { trpc } from 'modules/common/trpc';
import { User } from '@bless/types/user/type';

export const useCurrentUser = (): User => {
  const { data } = trpc.user.getCurrent.useQuery();
  return data ?? ({} as User);
};
