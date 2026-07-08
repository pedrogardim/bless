import { z } from "zod";

export const saveRelationInput = z.object({
  itemId: z.string(),
  type: z.union([z.literal("like"), z.literal("dislike"), z.literal("superlike")]),
});

export type SaveRelationInput = z.infer<typeof saveRelationInput>;

export const listRelationsInput = z.object({
  userId: z.string(),
  type: z.union([z.literal("likes"), z.literal("dislikes")]),
  limit: z.number().optional(),
  skip: z.number().optional(),
});

export type ListRelationsInput = z.infer<typeof listRelationsInput>;

export const switchRelationTypeInput = z.object({
  relationId: z.string(),
  userId: z.string(),
  newType: z.string(),
});

export type SwitchRelationTypeInput = z.infer<typeof switchRelationTypeInput>;
