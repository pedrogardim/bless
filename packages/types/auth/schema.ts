import { z } from "zod";
import { userSchema } from "../user/schema";

export const loginSignupInput = z.object({
  key: z.string(),
  userData: userSchema,
});

export type LoginSignupInput = z.infer<typeof loginSignupInput>;
