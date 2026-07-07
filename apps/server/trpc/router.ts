import { t } from "./trpc";
import { userRouter } from "../modules/user/router";
import { recommendationsRouter } from "../modules/recommendation/router";
import { relationRouter } from "../modules/relation/router";
import { storageRouter } from "../modules/storage/router";
import { authRouter } from "../modules/auth/router";

export const appRouter = t.router({
  auth: authRouter,
  user: userRouter,
  recommendations: recommendationsRouter,
  relation: relationRouter,
  storage: storageRouter,
});

export type AppRouter = typeof appRouter;
