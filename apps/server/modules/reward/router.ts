import z from "zod";
import { procedure, t } from "../../trpc/trpc";

import { getUserReferrals } from "./service";

export const rewardRouter = t.router({
  getUserReferrals: procedure.input(z.string()).query(({ input }) => getUserReferrals(input)),
});
