import { z } from "zod";

export const saveRelationInput = z.object({
  itemId: z.string(),
  type: z.union([z.literal("like"), z.literal("dislike"), z.literal("superlike")]),
});

export type SaveRelationInput = z.infer<typeof saveRelationInput>;
