import { z } from "zod";

export const reportUserInput = z.object({
  targetId: z.string(),
  message: z.string(),
  matchId: z.string().optional(),
});

export type ReportUserInput = z.infer<typeof reportUserInput>;
