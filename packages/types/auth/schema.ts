import { z } from "zod";
import { userSchema } from "../user/schema";

export const loginSignupUserSchema = userSchema
  .extend({
    profile: userSchema.shape.profile.partial(),
  })
  .partial()
  .required({ email: true });

export const loginSignupInput = z.object({
  key: z.string(),
  userData: loginSignupUserSchema,
});

export type LoginSignupUser = z.infer<typeof loginSignupUserSchema>;
export type LoginSignupInput = z.infer<typeof loginSignupInput>;
