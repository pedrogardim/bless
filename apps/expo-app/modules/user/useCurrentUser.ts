import { trpc } from 'modules/common/trpc';
import { User } from '@bless/types/user/type';

export const useCurrentUser = (): User => {
  const { data: user } = trpc.user.getCurrent.useQuery();
  return user ?? ({} as User);
};
