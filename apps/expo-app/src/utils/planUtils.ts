import { User } from 'types/user';

export const isUserGold = (appUser: User) => {
  const isPaidGold = appUser.plan === 'gold';
  const isTempGold =
    !!appUser.goldUntil && +new Date(appUser.goldUntil) > +new Date();

  return isPaidGold || isTempGold;
};
