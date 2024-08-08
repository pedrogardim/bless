import { userRouter } from "../modules/user/router";
import { t } from "./trpc";

export const appRouter = t.router({
  user: userRouter,
});

export type AppRouter = typeof appRouter;
