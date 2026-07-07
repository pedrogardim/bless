import { t, noAuthProcedure } from "../../trpc/trpc";
import { loginSignup } from "./service";
import { loginSignupInput } from "@bless/types/auth/schema";

export const authRouter = t.router({
  loginSignup: noAuthProcedure
    .input(loginSignupInput)
    .mutation(({ ctx, input }) => loginSignup(input.key, input.userData, ctx.req.server.jwt.sign)),
});
