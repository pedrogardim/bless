import { z } from "zod";

export const saveMatchInput = z.object({
  itemId: z.string(),
  isInstant: z.boolean(),
});

export type SaveMatchInput = z.infer<typeof saveMatchInput>;

export const deleteMatchInput = z.object({
  matchId: z.string(),
  sourceUserId: z.string().optional(),
  targetUserId: z.string().optional(),
});

export type DeleteMatchInput = z.infer<typeof deleteMatchInput>;
