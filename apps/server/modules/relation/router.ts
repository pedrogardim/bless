import { z } from "zod";
import { procedure, t } from "../../trpc/trpc";

import { saveRelationInput } from "@bless/types/relation/schema";
import { getRelationBack, saveRelation, undoRelation } from "./service";

export const relationRouter = t.router({
  save: procedure
    .input(saveRelationInput)
    .mutation(({ input, ctx }) =>
      saveRelation(ctx.user?.userId as string, input.itemId, input.type),
    ),
  undo: procedure
    .input(z.string())
    .mutation(({ input, ctx }) => undoRelation(ctx.user?.userId as string, input)),
  getBack: procedure
    .input(z.string())
    .query(({ input, ctx }) => getRelationBack(ctx.user?.userId as string, input)),
});
