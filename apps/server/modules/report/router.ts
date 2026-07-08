import { procedure, t } from "../../trpc/trpc";

import { reportUser } from "./service";
import { reportUserInput } from "@bless/types/report/schema";

export const reportRouter = t.router({
  reportUser: procedure
    .input(reportUserInput)
    .mutation(({ input, ctx }) =>
      reportUser(input.targetId, ctx.user?.userId as string, input.message, input.matchId),
    ),
});
