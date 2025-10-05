import { User } from "types/user";
import { AuthUser } from "../store/authStore";

export const isUserGold = (appUser: User | AuthUser | null) => {
  if (!appUser) return false;

  const isPaidGold = appUser.plan === "gold";
  const isTempGold = !!appUser.gold_until && +new Date(appUser.gold_until) > +new Date();

  return isPaidGold || isTempGold;
};
