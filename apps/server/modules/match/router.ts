import { t } from "../../trpc/trpc";
import z from "zod";

import { deleteMatchInput, saveMatchInput } from "@bless/types/match/schema";
import { deleteMatch, getByUserId, resetUserMatches, saveMatch } from "./service";

export const matchRouter = t.router({
  save: t.procedure
    .input(saveMatchInput)
    .query(({ input, ctx }) => saveMatch(ctx.user?.userId as string, input)),
  getByUserId: t.procedure.input(z.string()).query(({ input, ctx }) => getByUserId(input)),
  delete: t.procedure
    .input(deleteMatchInput)
    .mutation(({ input, ctx }) => deleteMatch(input.matchId, input.sourceUserId, input.targetUserId)),
  resetUserMatches: t.procedure
    .input(z.string())
    .query(({ input, ctx }) => resetUserMatches(input)),
});
