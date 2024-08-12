import { recommendationsRouter } from "../modules/recommendation/router";
import { relationRouter } from "../modules/relation/router";
import { userRouter } from "../modules/user/router";
import { t } from "./trpc";

export const appRouter = t.router({
  user: userRouter,
  recommendations: recommendationsRouter,
  relation: relationRouter,
});

export type AppRouter = typeof appRouter;
