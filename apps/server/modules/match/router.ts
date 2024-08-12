import { z } from "zod";
import { t, procedure } from "../../trpc/trpc";

import { saveMatchInput } from "@bless/types/match/schema";
import { saveMatch } from "./service";

export const matchRounter = t.router({
  save: t.procedure
    .input(saveMatchInput)
    .query(({ input, ctx }) => saveMatch(ctx.user?.userId as string, input)),
});
