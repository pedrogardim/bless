import { z } from "zod";
import { procedure, t } from "../../trpc/trpc";

import {
  listRelationsInput,
  saveRelationInput,
  switchRelationTypeInput,
} from "@bless/types/relation/schema";
import {
  getReceivedLikes,
  getRelationBack,
  listRelations,
  saveRelation,
  switchRelationType,
  undoRelation,
} from "./service";

export const relationRouter = t.router({
  list: procedure
    .input(listRelationsInput)
    .query(({ input, ctx }) => listRelations(input.userId, input.type, input.limit, input.skip)),
  getReceivedLikes: procedure.query(({ ctx }) => getReceivedLikes(ctx.user?.userId as string)),
  getBack: procedure
    .input(z.string())
    .query(({ input, ctx }) => getRelationBack(ctx.user?.userId as string, input)),
  save: procedure
    .input(saveRelationInput)
    .mutation(({ input, ctx }) =>
      saveRelation(ctx.user?.userId as string, input.itemId, input.type),
    ),
  undo: procedure
    .input(z.string())
    .mutation(({ input, ctx }) => undoRelation(ctx.user?.userId as string, input)),
  switchType: procedure
    .input(switchRelationTypeInput)
    .mutation(({ input, ctx }) =>
      switchRelationType(input.relationId, input.userId, input.newType),
    ),
});
