import { z } from "zod";
import { t, procedure } from "../../trpc/trpc";

import { saveRelationInput, undoRelationInput } from "@bless/types/relation/schema";
import { getRelationBack, saveRelation, undoRelation } from "./service";
import { get } from "mongoose";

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
