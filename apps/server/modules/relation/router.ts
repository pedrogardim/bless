import { z } from "zod";
import { t } from "../../trpc/trpc";

import { saveRelationInput } from "@bless/types/relation/schema";
import { getRelationBack, saveRelation, undoRelation } from "./service";

export const relationRouter = t.router({
  save: t.procedure
    .input(saveRelationInput)
    .mutation(({ input, ctx }) =>
      saveRelation(ctx.user?.userId as string, input.itemId, input.type)
    ),
  undo: t.procedure
    .input(z.string())
    .mutation(({ input, ctx }) => undoRelation(ctx.user?.userId as string, input)),
  getBack: t.procedure
    .input(z.string())
    .query(({ input, ctx }) => getRelationBack(ctx.user?.userId as string, input)),
});
