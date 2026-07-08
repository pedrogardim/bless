import { trpc } from 'modules/common/trpc';
import { User } from '@bless/types/user/type';

export const useCurrentUser = () => {
  const appUser = trpc.user.getCurrent.useQuery().data || ({} as User);
  return appUser;
};
