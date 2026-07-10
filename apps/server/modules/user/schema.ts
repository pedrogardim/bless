import { userSchema } from "@bless/types/user/schema";
import { z } from "zod";

export const getUserSchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
  search: z.string().optional(),
  sortField: z.string().optional(),
  sortOrder: z.union([z.literal(1), z.literal(-1)]).optional(),
  filter: z.literal("plan").optional(),
});

export const getUserBySchema = z.object({
  key: z.string(),
  value: z.string(),
});

export const getUserProfileSchema = z.object({
  id: z.string(),
  targetId: z.string(),
});

export const updateUserSchema = z.object({
  id: z.string(),
  data: userSchema.partial(),
  upsert: z.boolean().optional(),
});

export const updateEnergySchema = z.object({
  id: z.string(),
  energy: z.number(),
  upsert: z.boolean().optional(),
});

export type GetUserInput = z.infer<typeof getUserSchema>;

export type GetUserByInput = z.infer<typeof getUserBySchema>;

export type GetUserProfileInput = z.infer<typeof getUserProfileSchema>;

export type UpdateUserInput = z.infer<typeof updateUserSchema>;

export type UpdateEnergyInput = z.infer<typeof updateEnergySchema>;
