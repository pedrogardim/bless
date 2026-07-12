import z from "zod";
import { t, noAuthProcedure } from "../../trpc/trpc";
import { authWithEmailOTP, loginSignup, sendEmailOTP } from "./service";
import { loginSignupInput } from "@bless/types/auth/schema";

export const authRouter = t.router({
  loginSignup: noAuthProcedure
    .input(loginSignupInput)
    .mutation(({ ctx, input }) => loginSignup(input.key, input.userData, ctx.req.server.jwt.sign)),
  sendEmailOTP: noAuthProcedure
    .input(z.string())
    .mutation(({ ctx, input }) => sendEmailOTP(input, ctx?.locale)),
  authWithEmailOTP: noAuthProcedure
    .input(z.object({ email: z.string(), otp: z.string() }))
    .mutation(({ ctx, input }) =>
      authWithEmailOTP(input.email, input.otp, ctx.req.server.jwt.sign),
    ),
});
