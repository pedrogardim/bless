import { t } from "./trpc";
import { userRouter } from "../modules/user/router";
import { recommendationsRouter } from "../modules/recommendation/router";
import { relationRouter } from "../modules/relation/router";
import { storageRouter } from "../modules/storage/router";
import { authRouter } from "../modules/auth/router";
import { matchRouter } from "../modules/match/router";

export const appRouter = t.router({
  auth: authRouter,
  user: userRouter,
  recommendations: recommendationsRouter,
  relation: relationRouter,
  storage: storageRouter,
  match: matchRouter,
});

export type AppRouter = typeof appRouter;
