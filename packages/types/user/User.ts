import { z } from "zod";
import { userSchema } from "./userSchema";

export type User = z.infer<typeof userSchema>;
