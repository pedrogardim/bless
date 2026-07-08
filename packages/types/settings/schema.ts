import { z } from "zod";

export const updateSettingsInput = z.object({
  plans: z.object({
    free: z.object({
      allowedDailySwipes: z.number(),
      swipesBetweenAds: z.number(),
    }),
  }),
});

export type UpdateSettingsInput = z.infer<typeof updateSettingsInput>;
