import { z } from "zod";

export const saveMatchInput = z.object({
  itemId: z.string(),
  isInstant: z.boolean(),
});

export type SaveMatchInput = z.infer<typeof saveMatchInput>;
